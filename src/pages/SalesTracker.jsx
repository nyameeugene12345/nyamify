import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Plus, Trash2, TrendingUp, Search, Pencil, X } from 'lucide-react';

const STORAGE_KEY = 'nyamify_sales_records';

function loadSales() {
  try {
    const records = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return records.map(sale => ({
      ...sale,
      customer: sale.customer || '',
      phone: sale.phone || '',
      totalAmount: Number(sale.totalAmount ?? sale.amount ?? 0),
      amountPaid: Number(sale.amountPaid ?? sale.amount ?? 0),
      paymentMethod: sale.paymentMethod || 'Cash'
    }));
  } catch {
    return [];
  }
}

function money(value) {
  return `GH₵ ${Number(value || 0).toFixed(2)}`;
}

function paymentStatus(sale) {
  if (sale.amountPaid >= sale.totalAmount) return 'Paid';
  if (sale.amountPaid > 0) return 'Partially Paid';
  return 'Unpaid';
}

export default function SalesTracker({ toolTitle, onBack }) {
  const [sales, setSales] = useState(loadSales);
  const [product, setProduct] = useState('');
  const [customer, setCustomer] = useState('');
  const [phone, setPhone] = useState('');
  const [totalAmount, setTotalAmount] = useState('');
  const [amountPaid, setAmountPaid] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filterDate, setFilterDate] = useState('');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sales));
    } catch {
      setError('Unable to save changes. Your browser storage may be full.');
    }
  }, [sales]);

  const totalSales = sales.reduce((sum, sale) => sum + sale.totalAmount, 0);
  const totalReceived = sales.reduce((sum, sale) => sum + sale.amountPaid, 0);
  const outstanding = totalSales - totalReceived;

  const filteredSales = useMemo(() => {
    const term = search.trim().toLowerCase();

    return sales.filter(sale => {
      const matchesSearch =
        !term ||
        (sale.customer || '').toLowerCase().includes(term) ||
        (sale.product || '').toLowerCase().includes(term) ||
        (sale.phone || '').toLowerCase().includes(term);

      const matchesDate = !filterDate || sale.date === filterDate;

      return matchesSearch && matchesDate;
    });
  }, [sales, search, filterDate]);

  function resetForm() {
    setProduct('');
    setCustomer('');
    setPhone('');
    setTotalAmount('');
    setAmountPaid('');
    setPaymentMethod('Cash');
    setDate(new Date().toISOString().slice(0, 10));
    setEditingId(null);
    setError('');
  }

  function saveSale(event) {
    event.preventDefault();
    setError('');

    const total = Number(totalAmount);
    const paid = Number(amountPaid);

    if (!product.trim() || !customer.trim() || !totalAmount || total <= 0) {
      setError('Please complete all required fields.');
      return;
    }

    if (amountPaid === '' || !Number.isFinite(paid) || paid < 0 || paid > total) {
      setError('Amount paid cannot be greater than the sale price.');
      return;
    }

    const saleData = {
      product: product.trim(),
      customer: customer.trim(),
      phone: phone.trim(),
      totalAmount: total,
      amountPaid: paid,
      amount: paid,
      paymentMethod,
      date
    };

    if (editingId !== null) {
      setSales(current =>
        current.map(sale =>
          sale.id === editingId ? { ...sale, ...saleData } : sale
        )
      );
    } else {
      setSales(current => [{ id: Date.now(), ...saleData }, ...current]);
    }

    resetForm();
  }

  function startEditing(sale) {
    setEditingId(sale.id);
    setProduct(sale.product || '');
    setCustomer(sale.customer || '');
    setPhone(sale.phone || '');
    setTotalAmount(String(sale.totalAmount));
    setAmountPaid(String(sale.amountPaid));
    setPaymentMethod(sale.paymentMethod || 'Cash');
    setDate(sale.date || new Date().toISOString().slice(0, 10));
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function deleteSale(id) {
    if (window.confirm('Delete this sale record permanently?')) {
      setSales(current => current.filter(item => item.id !== id));
      if (editingId === id) resetForm();
    }
  }

  return (
    <main className="tracker-page">
      <header className="tracker-header">
        <button className="tracker-back" onClick={onBack}>
          <ArrowLeft size={18} /> Back to NYAMIFY
        </button>
        <div className="tracker-brand">
          NYAMIFY <span>BUSINESS TOOLS</span>
        </div>
      </header>

      <section className="tracker-content">
        <div className="tracker-heading">
          <span>BUSINESS MANAGEMENT</span>
          <h1>{toolTitle || 'Sales Tracker'}</h1>
          <p>Manage customers, record sales and monitor payments.</p>
        </div>

        <div className="tracker-summary">
          <div>
            <span>TOTAL SALES</span>
            <h2>{money(totalSales)}</h2>
            <small>Total value of recorded sales</small>
          </div>
          <TrendingUp size={30} />
        </div>

        <div className="tracker-stats">
          <div>
            <span>MONEY RECEIVED</span>
            <h2>{money(totalReceived)}</h2>
          </div>
          <div>
            <span>OUTSTANDING BALANCE</span>
            <h2>{money(outstanding)}</h2>
          </div>
        </div>

        <form className="tracker-form" onSubmit={saveSale}>
          <h2>{editingId !== null ? 'Edit sale record' : 'Record a sale'}</h2>

          <label>Customer name *</label>
          <input value={customer} onChange={e => setCustomer(e.target.value)} placeholder="Enter customer name" required />

          <label>Customer phone number</label>
          <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="Enter phone number" />

          <label>Product or item *</label>
          <input value={product} onChange={e => setProduct(e.target.value)} placeholder="Enter product name" required />

          <label>Total sale price (GH₵) *</label>
          <input type="number" min="0.01" step="0.01" value={totalAmount} onChange={e => setTotalAmount(e.target.value)} placeholder="Enter total sale price" required />

          <label>Amount paid (GH₵) *</label>
          <input type="number" min="0" step="0.01" value={amountPaid} onChange={e => setAmountPaid(e.target.value)} placeholder="Enter amount received" required />

          <label>Payment method</label>
          <select value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)}>
            <option>Cash</option>
            <option>Mobile Money</option>
            <option>Bank Transfer</option>
          </select>

          <label>Sale date</label>
          <input type="date" value={date} onChange={e => setDate(e.target.value)} required />

          {error && <p className="tracker-error">{error}</p>}

          <div className="tracker-form-actions">
            <button className="tracker-submit" type="submit">
              {editingId !== null ? <Pencil size={18} /> : <Plus size={18} />}
              {editingId !== null ? 'Update sale' : 'Save sale'}
            </button>

            {editingId !== null && (
              <button className="tracker-cancel" type="button" onClick={resetForm}>
                <X size={17} /> Cancel editing
              </button>
            )}
          </div>
        </form>

        <div className="tracker-records">
          <h2>Sales history ({sales.length})</h2>

          <div className="tracker-filters">
            <div className="tracker-search">
              <Search size={18} />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search customer, phone or product..."
              />
            </div>

            <div className="tracker-date-filter">
              <label htmlFor="tracker-date">Filter by date</label>
              <input
                id="tracker-date"
                type="date"
                value={filterDate}
                onChange={e => setFilterDate(e.target.value)}
              />
            </div>

            {(search || filterDate) && (
              <button
                type="button"
                className="tracker-clear"
                onClick={() => {
                  setSearch('');
                  setFilterDate('');
                }}
              >
                Clear filters
              </button>
            )}
          </div>

          <p className="tracker-result-count">
            Showing {filteredSales.length} of {sales.length} records
          </p>

          {filteredSales.length === 0 ? (
            <p className="tracker-empty">
              {sales.length === 0
                ? 'No sales recorded yet. Add your first sale above.'
                : 'No matching sales found. Try another search or date.'}
            </p>
          ) : (
            filteredSales.map(sale => (
              <div className="tracker-sale" key={sale.id}>
                <div>
                  <strong>{sale.product}</strong>
                  <small>Customer: {sale.customer || 'Not recorded'}</small>
                  {sale.phone && <small>Phone: {sale.phone}</small>}
                  <small>{sale.date}</small>
                  <small>Payment: {sale.paymentMethod}</small>
                  <small>Status: {paymentStatus(sale)}</small>
                  <small>Balance: {money(sale.totalAmount - sale.amountPaid)}</small>
                </div>

                <div>
                  <strong>{money(sale.totalAmount)}</strong>
                  <small>Paid: {money(sale.amountPaid)}</small>
                </div>

                <div className="tracker-record-actions">
                  <button type="button" aria-label="Edit sale" title="Edit sale" onClick={() => startEditing(sale)}>
                    <Pencil size={17} />
                  </button>
                  <button type="button" aria-label="Delete sale" title="Delete sale" onClick={() => deleteSale(sale.id)}>
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </main>
  );
}
