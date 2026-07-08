const express = require('express');
const cors = require('cors');
const crypto = require('crypto');

const app = express();
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

// ─────────────────────────────────────────────────────────────
// RAZORPAY SETUP
// Replace with your keys from: https://dashboard.razorpay.com
// Use TEST keys (rzp_test_...) for development
// ─────────────────────────────────────────────────────────────
const RAZORPAY_KEY_ID     = process.env.RAZORPAY_KEY_ID     || 'rzp_test_YOUR_KEY_ID_HERE';
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || 'YOUR_KEY_SECRET_HERE';

let razorpay = null;
try {
  const Razorpay = require('razorpay');
  razorpay = new Razorpay({ key_id: RAZORPAY_KEY_ID, key_secret: RAZORPAY_KEY_SECRET });
  console.log('✅ Razorpay SDK initialized');
} catch (e) {
  console.warn('⚠️  Razorpay SDK not loaded — run: npm install');
}

// ─────────────────────────────────────────────────────────────
// IN-MEMORY STORE
// ─────────────────────────────────────────────────────────────
let invoices = [
  { id: 'INV-2024-001', shipmentId: 'TRQ-8901', customer: 'Tata Steel', route: 'Jamshedpur → Mumbai', amount: 85000, currency: 'INR', dueDate: '2026-07-15', status: 'unpaid', type: 'national', createdAt: '2026-07-01' },
  { id: 'INV-2024-002', shipmentId: 'TRQ-8902', customer: 'Reliance Exports', route: 'Kandla Port → Dubai', amount: 350000, currency: 'INR', dueDate: '2026-07-10', status: 'overdue', type: 'international', createdAt: '2026-06-28' },
  { id: 'INV-2024-003', shipmentId: 'TRQ-8899', customer: 'Mahindra Auto', route: 'Pune → Delhi', amount: 112000, currency: 'INR', dueDate: '2026-07-20', status: 'paid', type: 'national', createdAt: '2026-06-25', paidAt: '2026-07-01', paymentMethod: 'UPI', transactionId: 'pay_test_abc123' },
  { id: 'INV-2024-004', shipmentId: 'TRQ-8895', customer: 'Bharat Textiles', route: 'Surat → New York', amount: 708500, currency: 'INR', dueDate: '2026-07-25', status: 'partial', type: 'international', createdAt: '2026-06-30', paidAmount: 350000 },
  { id: 'INV-2024-005', shipmentId: 'TRQ-8910', customer: 'Infosys BPO', route: 'Bangalore → Hyderabad', amount: 45000, currency: 'INR', dueDate: '2026-07-30', status: 'unpaid', type: 'national', createdAt: '2026-07-05' },
  { id: 'INV-2024-006', shipmentId: 'TRQ-8911', customer: 'Asian Paints', route: 'Mumbai → Ahmedabad', amount: 67500, currency: 'INR', dueDate: '2026-08-05', status: 'unpaid', type: 'national', createdAt: '2026-07-06' },
];

let payments = [
  { id: 'PAY-001', invoiceId: 'INV-2024-003', amount: 112000, currency: 'INR', method: 'UPI', status: 'success', transactionId: 'pay_test_abc123', paidAt: '2026-07-01T10:30:00Z', notes: 'Paid via PhonePe UPI' },
  { id: 'PAY-002', invoiceId: 'INV-2024-004', amount: 350000, currency: 'INR', method: 'Net Banking (HDFC)', status: 'success', transactionId: 'pay_test_def456', paidAt: '2026-07-02T14:00:00Z', notes: 'Partial payment via HDFC Net Banking' },
];

// ─────────────────────────────────────────────────────────────
// INVOICE ROUTES
// ─────────────────────────────────────────────────────────────
app.get('/api/invoices', (req, res) => {
  const { status, customerId } = req.query;
  let result = [...invoices];
  if (status && status !== 'all') result = result.filter(i => i.status === status);
  res.json({ success: true, data: result });
});

app.get('/api/invoices/:id', (req, res) => {
  const inv = invoices.find(i => i.id === req.params.id);
  if (!inv) return res.status(404).json({ success: false, message: 'Invoice not found' });
  res.json({ success: true, data: inv });
});

app.patch('/api/invoices/:id', (req, res) => {
  const idx = invoices.findIndex(i => i.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'Invoice not found' });
  invoices[idx] = { ...invoices[idx], ...req.body };
  res.json({ success: true, data: invoices[idx] });
});

// ─────────────────────────────────────────────────────────────
// PAYMENT ROUTES — RAZORPAY ONLINE
// ─────────────────────────────────────────────────────────────

// Create Razorpay Order
app.post('/api/payment/create-order', async (req, res) => {
  try {
    const { invoiceId, amount, currency = 'INR' } = req.body;
    if (!invoiceId || !amount) return res.status(400).json({ success: false, message: 'invoiceId and amount are required' });

    if (!razorpay || RAZORPAY_KEY_ID.includes('YOUR_KEY')) {
      // Demo mode — return mock order so UI can still be tested
      return res.json({
        success: true,
        demo: true,
        key: RAZORPAY_KEY_ID,
        order: {
          id: `order_demo_${Date.now()}`,
          amount: amount * 100,
          currency,
          receipt: invoiceId,
        },
      });
    }

    const order = await razorpay.orders.create({
      amount: Math.round(amount * 100), // paise
      currency,
      receipt: invoiceId,
      notes: { invoiceId, platform: 'TransMAT' },
      payment_capture: 1,
    });

    res.json({ success: true, key: RAZORPAY_KEY_ID, order });
  } catch (err) {
    console.error('Razorpay order error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// Verify Razorpay Payment Signature
app.post('/api/payment/verify', (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, invoiceId } = req.body;

    if (razorpay_order_id.startsWith('order_demo_')) {
      // Demo mode — auto-verify
      markInvoicePaid(invoiceId, razorpay_payment_id || 'demo_pay_' + Date.now(), 'Razorpay (Demo)');
      return res.json({ success: true, message: 'Demo payment verified' });
    }

    const body = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSig = crypto.createHmac('sha256', RAZORPAY_KEY_SECRET).update(body).digest('hex');

    if (expectedSig !== razorpay_signature) {
      return res.status(400).json({ success: false, message: 'Invalid payment signature' });
    }

    markInvoicePaid(invoiceId, razorpay_payment_id, 'Razorpay Online');
    res.json({ success: true, message: 'Payment verified and invoice updated' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ─────────────────────────────────────────────────────────────
// PAYMENT ROUTES — OFFLINE
// ─────────────────────────────────────────────────────────────
app.post('/api/payment/offline', (req, res) => {
  try {
    const { invoiceId, method, amount, reference, bankName, chequeNo, utrNo, date, notes } = req.body;
    if (!invoiceId || !method || !amount) {
      return res.status(400).json({ success: false, message: 'invoiceId, method, and amount are required' });
    }

    const invoice = invoices.find(i => i.id === invoiceId);
    if (!invoice) return res.status(404).json({ success: false, message: 'Invoice not found' });

    const payId = `PAY-${String(payments.length + 1).padStart(3, '0')}`;
    const txRef = reference || chequeNo || utrNo || `OFF-${Date.now()}`;

    const payment = {
      id: payId,
      invoiceId,
      amount: Number(amount),
      currency: invoice.currency,
      method,
      bankName: bankName || '',
      chequeNo: chequeNo || '',
      utrNo: utrNo || '',
      status: 'recorded',
      transactionId: txRef,
      paidAt: date ? new Date(date).toISOString() : new Date().toISOString(),
      notes: notes || '',
    };

    payments.push(payment);
    markInvoicePaid(invoiceId, txRef, method);
    res.json({ success: true, data: payment, message: `${method} payment recorded successfully` });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ─────────────────────────────────────────────────────────────
// PAYMENT HISTORY
// ─────────────────────────────────────────────────────────────
app.get('/api/payments', (req, res) => {
  res.json({ success: true, data: payments });
});

// ─────────────────────────────────────────────────────────────
// STATS
// ─────────────────────────────────────────────────────────────
app.get('/api/billing/stats', (req, res) => {
  const total = invoices.reduce((s, i) => s + i.amount, 0);
  const paid  = invoices.filter(i => i.status === 'paid').reduce((s, i) => s + i.amount, 0);
  const outstanding = invoices.filter(i => i.status !== 'paid').reduce((s, i) => s + i.amount, 0);
  const overdue = invoices.filter(i => i.status === 'overdue').length;
  res.json({ success: true, data: { total, paid, outstanding, overdue, invoiceCount: invoices.length } });
});

// ─────────────────────────────────────────────────────────────
// HELPER
// ─────────────────────────────────────────────────────────────
function markInvoicePaid(invoiceId, transactionId, method) {
  const idx = invoices.findIndex(i => i.id === invoiceId);
  if (idx !== -1) {
    invoices[idx].status = 'paid';
    invoices[idx].paidAt = new Date().toISOString();
    invoices[idx].transactionId = transactionId;
    invoices[idx].paymentMethod = method;
  }
}

// ─────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`\n🚀 TransMAT Backend running at http://localhost:${PORT}`);
  console.log(`📋 Razorpay Key: ${RAZORPAY_KEY_ID}`);
  if (RAZORPAY_KEY_ID.includes('YOUR_KEY')) {
    console.log(`⚠️  Running in DEMO mode. Add real keys to use live Razorpay.`);
    console.log(`   Set env: RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET`);
    console.log(`   Get test keys at: https://dashboard.razorpay.com/app/keys\n`);
  }
});
