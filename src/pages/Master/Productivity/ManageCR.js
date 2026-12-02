import React, { useState, useMemo } from 'react';
import { FaCheck, FaTimes } from 'react-icons/fa';
import './PalletManager.css';

export default function PalletManager() {
  const [pallets, setPallets] = useState([
    { 
      id: 1, 
      pallet: 'PLT240001', 
      order: 'ORD1001', 
      customer: 'ABC Printing', 
      product: 'Maplitho', 
      gsm: 70, 
      sizeA: 23, 
      sizeB: 36, 
      bundles: 16, 
      weight: '845 kg', 
      status: 'Prime',
      qcRemarks: '',
      approved: false
    },
    { 
      id: 2, 
      pallet: 'PLT240002', 
      order: 'ORD1002', 
      customer: 'ABC Printing', 
      product: 'Maplitho', 
      gsm: 70, 
      sizeA: 23, 
      sizeB: 36, 
      bundles: 14, 
      weight: '812 kg', 
      status: 'Prime',
      qcRemarks: '',
      approved: false
    },
    { 
      id: 3, 
      pallet: 'PLT240003', 
      order: 'ORD1003', 
      customer: 'Global Papers', 
      product: 'Art Paper', 
      gsm: 120, 
      sizeA: 25, 
      sizeB: 36, 
      bundles: 12, 
      weight: '720 kg', 
      status: 'NCP',
      qcRemarks: '',
      approved: false
    },
    { 
      id: 4, 
      pallet: 'PLT240004', 
      order: 'ORD1004', 
      customer: 'Sun Paper', 
      product: 'Kraft', 
      gsm: 80, 
      sizeA: 20, 
      sizeB: 30, 
      bundles: 10, 
      weight: '640 kg', 
      status: 'Stock Lot',
      qcRemarks: '',
      approved: false
    },
    { 
      id: 5, 
      pallet: 'PLT240005', 
      order: 'ORD1005', 
      customer: 'Premium Prints', 
      product: 'Copy Paper', 
      gsm: 80, 
      sizeA: 21, 
      sizeB: 29, 
      bundles: 18, 
      weight: '900 kg', 
      status: 'Prime',
      qcRemarks: '',
      approved: false
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const [showModal, setShowModal] = useState(false);

  const filteredPallets = useMemo(() => {
    return pallets.filter(pallet =>
      pallet.pallet.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pallet.order.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pallet.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pallet.product.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [pallets, searchTerm]);

  const statusOptions = ['Prime', 'NCP', 'Stock Lot', 'Mix', 'Grade Transfer'];

  const handleEditClick = (pallet) => {
    setEditingId(pallet.id);
    setEditData({
      customer: pallet.customer,
      status: pallet.status,
      qcRemarks: pallet.qcRemarks || ''
    });
    setShowModal(true);
  };

  const handleSave = () => {
    setPallets(pallets.map(p =>
      p.id === editingId 
        ? { 
            ...p, 
            customer: editData.customer,
            status: editData.status,
            qcRemarks: editData.qcRemarks,
            approved: true
          } 
        : p
    ));
    setShowModal(false);
    setEditingId(null);
    setEditData({});
  };

  const handleCancel = () => {
    setShowModal(false);
    setEditingId(null);
    setEditData({});
  };

  const getStatusClass = (status) => {
    const classMap = {
      'Prime': 'pm-status-prime',
      'NCP': 'pm-status-ncp',
      'Stock Lot': 'pm-status-stock-lot',
      'Mix': 'pm-status-mix',
      'Grade Transfer': 'pm-status-grade-transfer'
    };
    return classMap[status] || classMap['Prime'];
  };

  return (
    <div className="pm-container">
      {/* HEADER */}
      <div className="pm-header">
        <h1 className="pm-title">Mark FG Location</h1>
        <input
          type="text"
          placeholder="Search Product / Customer / Order"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pm-search-bar"
        />
      </div>

      {/* TABLE */}
      <div className="pm-table-wrapper">
        <table className="pm-table">
          <thead>
            <tr className="pm-table-head">
              <th className="pm-th">Pallet</th>
              <th className="pm-th">Order</th>
              <th className="pm-th">Customer</th>
              <th className="pm-th">Product</th>
              <th className="pm-th">GSM</th>
              <th className="pm-th">Size A</th>
              <th className="pm-th">Size B</th>
              <th className="pm-th">Bundles</th>
              <th className="pm-th">Weight</th>
              <th className="pm-th">Status</th>
              <th className="pm-th">Remarks</th>
              <th className="pm-th">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredPallets.map((pallet) => (
              <tr key={pallet.id} className="pm-tr">
                <td className="pm-td">{pallet.pallet}</td>
                <td className="pm-td">{pallet.order}</td>
                <td className="pm-td">{pallet.customer}</td>
                <td className="pm-td">{pallet.product}</td>
                <td className="pm-td">{pallet.gsm}</td>
                <td className="pm-td">{pallet.sizeA}</td>
                <td className="pm-td">{pallet.sizeB}</td>
                <td className="pm-td">{pallet.bundles}</td>
                <td className="pm-td">{pallet.weight}</td>

                {/* STATUS WITH APPROVED ICON */}
                <td className="pm-status-cell">
                  <div className="pm-status-content">
                    <span className={`pm-status-badge ${getStatusClass(pallet.status)}`}>
                      {pallet.status}
                    </span>
                    {pallet.approved && (
                      <span className="pm-approved-icon" title="Approved">
                        <FaCheck/>
                      </span>
                    )}
                  </div>
                </td>

                {/* REMARKS WITH APPROVED ICON */}
                <td className="pm-remarks-cell">
                  <div className="pm-remarks-content">
                    <span className="pm-remarks">
                      {pallet.qcRemarks ? pallet.qcRemarks.substring(0, 30) + (pallet.qcRemarks.length > 30 ? '...' : '') : '-'}
                    </span>
                    {/* {pallet.approved && pallet.qcRemarks && (
                      <span className="pm-approved-icon" title="Approved">
                        <FaCheck/>
                      </span>
                    )} */}
                  </div>
                </td>

                {/* ACTION BUTTON */}
                <td className="pm-action-cell">
                  <button className="pm-edit-btn" onClick={() => handleEditClick(pallet)}>
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL OVERLAY */}
      {showModal && (
        <div className="pm-modal-overlay" onClick={handleCancel}>
          <div className="pm-modal-content" onClick={(e) => e.stopPropagation()}>

            {/* MODAL HEADER */}
            <div className="pm-modal-header">
              <h2 className="pm-modal-title">Edit Pallet Details</h2>
              <button className="pm-close-btn" onClick={handleCancel}><FaTimes color='blue'/></button>
            </div>

            {/* MODAL BODY */}
            <div className="pm-modal-body">
              {/* CUSTOMER FIELD */}
              <div className="pm-form-group">
                <label className="pm-label">Customer Name</label>
                <input
                  type="text"
                  value={editData.customer}
                  onChange={(e) => setEditData({ ...editData, customer: e.target.value })}
                  className="pm-input"
                  placeholder="Enter customer name"
                />
              </div>

              {/* STATUS FIELD */}
              <div className="pm-form-group">
                <label className="pm-label">Status</label>
                <select
                  value={editData.status}
                  onChange={(e) => setEditData({ ...editData, status: e.target.value })}
                  className="pm-select"
                >
                  {statusOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {/* QC REMARKS FIELD */}
              <div className="pm-form-group">
                <label className="pm-label">QC Remarks</label>
                <textarea
                  value={editData.qcRemarks}
                  onChange={(e) => setEditData({ ...editData, qcRemarks: e.target.value })}
                  placeholder="Enter QC remarks..."
                  className="pm-textarea"
                />
              </div>
            </div>

            {/* MODAL FOOTER */}
            <div className="pm-modal-footer">
              <button className="pm-cancel-btn" onClick={handleCancel}>Cancel</button>
              <button className="pm-save-btn" onClick={handleSave}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
