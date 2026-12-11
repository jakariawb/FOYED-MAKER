/**
 * Foyed Maker - Invoice & Receipt Maker
 * Path: js/invoice-maker.js
 * Handles dynamic item rows, auto-calculations, currency switching, and high-res PDF export.
 */

let currencySymbol = '$';
let lineItems = [
  { id: 1, desc: 'Enterprise SaaS UI/UX Design System', qty: 1, rate: 1800 },
  { id: 2, desc: 'Responsive Front-End Implementation (Tailwind & HTML5)', qty: 35, rate: 45 },
  { id: 3, desc: 'Client-side PDF Engine Integration & QA Testing', qty: 1, rate: 450 }
];

function updateCurrency(symbol) {
  currencySymbol = symbol;
  renderItems();
  recalculateTotals();
}

function renderItems() {
  const editorContainer = document.getElementById('items-editor-container');
  const previewBody = document.getElementById('preview-items-body');

  if (!editorContainer || !previewBody) return;

  // Render Editor Inputs
  editorContainer.innerHTML = '';
  lineItems.forEach((item, index) => {
    const itemTotal = (item.qty * item.rate).toFixed(2);
    const row = document.createElement('div');
    row.className = 'p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2';
    row.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <input type="text" value="${item.desc}" oninput="updateItemField(${index}, 'desc', this.value)" placeholder="Item description" class="w-full text-xs font-bold px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white outline-none focus:border-cyan-500">
        ${lineItems.length > 1 ? `
          <button onclick="removeItem(${index})" class="text-rose-500 hover:text-rose-700 p-1.5 text-xs" title="Remove Item">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        ` : ''}
      </div>
      <div class="flex items-center gap-3 text-xs">
        <div class="w-20">
          <label class="text-[10px] text-slate-400 block">Qty</label>
          <input type="number" min="1" value="${item.qty}" oninput="updateItemField(${index}, 'qty', this.value)" class="w-full px-2 py-1 rounded-lg border border-slate-200 bg-white text-center outline-none">
        </div>
        <div class="flex-1">
          <label class="text-[10px] text-slate-400 block">Rate (${currencySymbol})</label>
          <input type="number" min="0" step="0.01" value="${item.rate}" oninput="updateItemField(${index}, 'rate', this.value)" class="w-full px-2 py-1 rounded-lg border border-slate-200 bg-white text-right outline-none">
        </div>
        <div class="w-24 text-right">
          <label class="text-[10px] text-slate-400 block">Total</label>
          <span class="font-mono font-bold text-slate-800 text-xs">${currencySymbol}${itemTotal}</span>
        </div>
      </div>
    `;
    editorContainer.appendChild(row);
  });

  // Render Live Document Preview Table Rows
  previewBody.innerHTML = '';
  lineItems.forEach(item => {
    const amount = (item.qty * item.rate).toFixed(2);
    const tr = document.createElement('tr');
    tr.className = 'border-b border-slate-100';
    tr.innerHTML = `
      <td class="py-2.5 px-2 text-slate-800 font-medium">${item.desc}</td>
      <td class="py-2.5 px-2 text-center text-slate-600 font-mono">${item.qty}</td>
      <td class="py-2.5 px-2 text-right text-slate-600 font-mono">${currencySymbol}${parseFloat(item.rate).toFixed(2)}</td>
      <td class="py-2.5 px-2 text-right text-slate-900 font-mono font-bold">${currencySymbol}${amount}</td>
    `;
    previewBody.appendChild(tr);
  });
}

function updateItemField(index, field, value) {
  if (field === 'qty') {
    lineItems[index].qty = Math.max(1, parseInt(value) || 0);
  } else if (field === 'rate') {
    lineItems[index].rate = Math.max(0, parseFloat(value) || 0);
  } else {
    lineItems[index].desc = value;
  }
  renderItems();
  recalculateTotals();
}

function addLineItem() {
  lineItems.push({
    id: Date.now(),
    desc: 'New Service Item / Deliverable',
    qty: 1,
    rate: 100
  });
  renderItems();
  recalculateTotals();
}

function removeItem(index) {
  if (lineItems.length > 1) {
    lineItems.splice(index, 1);
    renderItems();
    recalculateTotals();
  }
}

function recalculateTotals() {
  let subtotal = 0;
  lineItems.forEach(item => {
    subtotal += item.qty * item.rate;
  });

  const taxRate = parseFloat(document.getElementById('inv-tax-rate')?.value) || 0;
  const discountRate = parseFloat(document.getElementById('inv-discount-rate')?.value) || 0;

  const taxAmount = (subtotal * taxRate) / 100;
  const discountAmount = (subtotal * discountRate) / 100;
  const grandTotal = Math.max(0, subtotal + taxAmount - discountAmount);

  // Update Preview Elements
  const elSubtotal = document.getElementById('preview-subtotal');
  const elTaxRate = document.getElementById('preview-tax-rate');
  const elTaxAmount = document.getElementById('preview-tax-amount');
  const elDiscountRate = document.getElementById('preview-discount-rate');
  const elDiscountAmount = document.getElementById('preview-discount-amount');
  const elGrandTotal = document.getElementById('preview-grand-total');

  if (elSubtotal) elSubtotal.textContent = `${currencySymbol}${subtotal.toFixed(2)}`;
  if (elTaxRate) elTaxRate.textContent = taxRate;
  if (elTaxAmount) elTaxAmount.textContent = `${currencySymbol}${taxAmount.toFixed(2)}`;
  if (elDiscountRate) elDiscountRate.textContent = discountRate;
  if (elDiscountAmount) elDiscountAmount.textContent = `-${currencySymbol}${discountAmount.toFixed(2)}`;
  if (elGrandTotal) elGrandTotal.textContent = `${currencySymbol}${grandTotal.toFixed(2)}`;
}

function syncHeaderDetails() {
  const fields = [
    { input: 'inv-number', preview: 'preview-inv-number' },
    { input: 'inv-date', preview: 'preview-inv-date' },
    { input: 'inv-due-date', preview: 'preview-inv-due-date' },
    { input: 'inv-ref', preview: 'preview-inv-ref' },
    { input: 'seller-name', preview: 'preview-seller-name' },
    { input: 'seller-address', preview: 'preview-seller-address' },
    { input: 'client-company', preview: 'preview-client-company' },
    { input: 'client-name', preview: 'preview-client-name' },
    { input: 'client-address', preview: 'preview-client-address' }
  ];

  fields.forEach(f => {
    const inp = document.getElementById(f.input);
    const prv = document.getElementById(f.preview);
    if (inp && prv) {
      prv.textContent = inp.value;
    }
  });

  const sellerEmail = document.getElementById('seller-email')?.value || '';
  const sellerPhone = document.getElementById('seller-phone')?.value || '';
  const contactPrv = document.getElementById('preview-seller-contact');
  if (contactPrv) {
    contactPrv.textContent = `${sellerEmail} â€¢ ${sellerPhone}`;
  }
}

function exportInvoicePDF() {
  const invNumber = document.getElementById('inv-number')?.value || 'Invoice';
  const filename = `${invNumber}.pdf`;

  if (typeof exportElementToPDF === 'function') {
    exportElementToPDF('document-preview', filename);
  } else {
    window.print();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderItems();
  recalculateTotals();

  // Attach live sync listeners
  const formInputs = document.querySelectorAll('input');
  formInputs.forEach(inp => {
    inp.addEventListener('input', () => {
      syncHeaderDetails();
      recalculateTotals();
    });
  });
});

