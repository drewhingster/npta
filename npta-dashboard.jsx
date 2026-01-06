import React, { useState, useCallback, useRef } from 'react';
import { FileText, Download, Calendar, Plus, Trash2, ChevronDown, ChevronUp, Save, FileCheck } from 'lucide-react';

// NPTA Form Dashboard for Bureau of Statistics Procurement
export default function NPTAFormDashboard() {
  const [activeTab, setActiveTab] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  // Form data state - shared across all 5 pages
  const [formData, setFormData] = useState({
    // Common fields (repeated on all pages)
    procurementYear: new Date().getFullYear().toString(),
    seqNumber: '',
    agencyCode: '03',
    agencyName: 'Ministry of Finance / Bureau of Statistics',
    programmeCode: '',
    programmeName: '',
    activityDeptAcctCode: '',
    activityDeptAcctName: '',
    completeProcurementDate: '',
    itemsToBeProcured: '',
    estimatedCost: '',
    numberOfAttachments: '',
    
    // Page 1 specific
    reasonPurpose: '',
    procurementSpecifications: '',
    preparedByPage1Name: '',
    preparedByPage1Title: '',
    
    // Page 2 specific - Interim Procurement Request Observations
    interimObservationsPage2: '',
    preparedByPage2Name: '',
    preparedByPage2Title: '',
    
    // Page 3 specific - Interim Procurement Request Observations (RO)
    interimObservationsPage3: '',
    preparedByPage3Name: '',
    preparedByPage3Title: '',
    
    // Page 4 specific - Stop/Process Interim Procurement Request Observations (PM)
    stopProcessInterimObservationsPage4: '',
    preparedByPage4Name: '',
    preparedByPage4Title: '',
    
    // Page 5 specific - Stop/Process New Procurement Request Observations (Entity Head)
    stopProcessNewObservationsPage5: '',
    preparedByPage5Name: '',
    preparedByPage5Title: '',
    
    // Checkboxes and selections
    procurementType: '', // goods_services, consulting, construction
    procurementMethod: '', // single_source, open_tendering, rfq, community_participation, restricted_tendering, rfp, shopping
    supplierCategory: '', // small_business, other_local, regional, international
    plannedProcurement: false,
    unplannedProcurement: false,
    fundsAdequate: false,
    fundsInadequate: false,
    fundsCommitted: false,
    fundsUncommitted: false,
    proceedWithRequest: false,
    stopRequest: false,
    sourceOfFunds: '', // government, development_partner, co_funded
    developmentPartnerName: '',
    projectCodeName: '',
    procurementPlanEstimatedCost: '',
    committedAmountRefNumber: '',
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCheckboxChange = (field) => {
    setFormData(prev => ({ ...prev, [field]: !prev[field] }));
  };

  // Year options
  const yearOptions = [];
  const currentYear = new Date().getFullYear();
  for (let i = currentYear - 2; i <= currentYear + 2; i++) {
    yearOptions.push(i.toString());
  }

  // Procurement type options
  const procurementTypes = [
    { value: 'goods_services', label: 'Goods & Services (non-consulting)' },
    { value: 'consulting', label: 'Consulting' },
    { value: 'construction', label: 'Construction' }
  ];

  // Procurement method options
  const procurementMethods = [
    { value: 'single_source', label: 'Single Source Procurement' },
    { value: 'open_tendering', label: 'Open Tendering' },
    { value: 'rfq', label: 'Request for Quotations' },
    { value: 'community_participation', label: 'Through Community Participation' },
    { value: 'restricted_tendering', label: 'Restricted Tendering' },
    { value: 'rfp', label: 'Request for Proposal' },
    { value: 'shopping', label: 'Shopping' }
  ];

  // Supplier category options
  const supplierCategories = [
    { value: 'small_business', label: 'Small Business' },
    { value: 'other_local', label: 'Other Local' },
    { value: 'regional', label: 'Regional' },
    { value: 'international', label: 'International' }
  ];

  // Source of funds options
  const sourcesOfFunds = [
    { value: 'government', label: 'Government' },
    { value: 'development_partner', label: 'Development Partner' },
    { value: 'co_funded', label: 'Co-Funded' }
  ];

  const generateDocument = async () => {
    setIsGenerating(true);
    
    try {
      // In production, this calls the backend API endpoint
      // Example: POST /api/generate-npta with formData as JSON body
      // The backend uses npta-generator.js to create the .docx file
      
      // For demo purposes, we simulate the generation
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Log the data that would be sent to backend
      console.log('NPTA Form Data for Generation:', JSON.stringify(formData, null, 2));
      
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
      
      // In production, the backend would return a download URL:
      // const response = await fetch('/api/generate-npta', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData)
      // });
      // const blob = await response.blob();
      // const url = window.URL.createObjectURL(blob);
      // const a = document.createElement('a');
      // a.href = url;
      // a.download = `NPTA_Request_Form_${formData.procurementYear}_${formData.seqNumber || 'draft'}.docx`;
      // a.click();
      
    } catch (error) {
      console.error('Error generating document:', error);
      alert('Error generating document. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  // Common header section component
  const CommonHeaderSection = ({ pageNumber }) => (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-6">
      <h3 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
        <FileText className="w-5 h-5" />
        Procurement Request Basic Info
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Procurement Year & Seq Number */}
        <div className="flex gap-2">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Procurement Year
            </label>
            <select
              value={formData.procurementYear}
              onChange={(e) => handleInputChange('procurementYear', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {yearOptions.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Seq. Number
            </label>
            <input
              type="text"
              value={formData.seqNumber}
              onChange={(e) => handleInputChange('seqNumber', e.target.value)}
              placeholder="e.g., 001"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Agency Code & Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Agency Code & Name
          </label>
          <input
            type="text"
            value={formData.agencyName}
            onChange={(e) => handleInputChange('agencyName', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Activity/Dept./Acct Code & Name */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Activity/Dept./Acct Code & Name
          </label>
          <input
            type="text"
            value={formData.activityDeptAcctName}
            onChange={(e) => handleInputChange('activityDeptAcctName', e.target.value)}
            placeholder="e.g., Administration Department / Stock Room / Inventories"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Complete Procurement Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Complete Procurement Date
          </label>
          <input
            type="date"
            value={formData.completeProcurementDate}
            onChange={(e) => handleInputChange('completeProcurementDate', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Item(s) to be Procured */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Item(s) to be Procured
          </label>
          <input
            type="text"
            value={formData.itemsToBeProcured}
            onChange={(e) => handleInputChange('itemsToBeProcured', e.target.value)}
            placeholder="e.g., Procurement of Inventory Stock - Refreshment and Tea Items"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Estimated Cost */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Estimated Cost ($)
          </label>
          <input
            type="text"
            value={formData.estimatedCost}
            onChange={(e) => handleInputChange('estimatedCost', e.target.value)}
            placeholder="e.g., 1,959,525.54"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Number of Attachments */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Number of Attachments
          </label>
          <input
            type="text"
            value={formData.numberOfAttachments}
            onChange={(e) => handleInputChange('numberOfAttachments', e.target.value)}
            placeholder="e.g., 56 pages"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
    </div>
  );

  // Page 1 - Initiate New Procurement Request
  const Page1Content = () => (
    <div className="space-y-6">
      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
        <h2 className="font-bold text-blue-800">
          100.01.01a - Initiate New Procurement Request
        </h2>
        <p className="text-sm text-blue-600">Prepared by Agency Requesting Officer (RO)</p>
      </div>

      <CommonHeaderSection pageNumber={1} />

      {/* Reason/Purpose of Procurement */}
      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Reason for/Purpose of Procurement
        </label>
        <textarea
          value={formData.reasonPurpose}
          onChange={(e) => handleInputChange('reasonPurpose', e.target.value)}
          rows={4}
          placeholder="Enter the reason/purpose for this procurement..."
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Procurement Type */}
      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Procurement Type (Tick One)
        </label>
        <div className="flex flex-wrap gap-4">
          {procurementTypes.map(type => (
            <label key={type.value} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="procurementType"
                value={type.value}
                checked={formData.procurementType === type.value}
                onChange={(e) => handleInputChange('procurementType', e.target.value)}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">{type.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Procurement Method */}
      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Procurement Method (Tick One - Optional)
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {procurementMethods.map(method => (
            <label key={method.value} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="procurementMethod"
                value={method.value}
                checked={formData.procurementMethod === method.value}
                onChange={(e) => handleInputChange('procurementMethod', e.target.value)}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">{method.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Supplier Category */}
      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Supplier Category (Tick One)
        </label>
        <div className="flex flex-wrap gap-4">
          {supplierCategories.map(cat => (
            <label key={cat.value} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="supplierCategory"
                value={cat.value}
                checked={formData.supplierCategory === cat.value}
                onChange={(e) => handleInputChange('supplierCategory', e.target.value)}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">{cat.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Procurement Specifications - Rich Text Area */}
      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Procurement Specifications
          <span className="text-xs text-gray-500 ml-2">(Accepts copy/paste from Excel or Word)</span>
        </label>
        <textarea
          value={formData.procurementSpecifications}
          onChange={(e) => handleInputChange('procurementSpecifications', e.target.value)}
          rows={10}
          placeholder="Paste or enter procurement specifications here. Tables and formatted text from Excel/Word can be pasted directly..."
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
        />
      </div>

      {/* Prepared By Section */}
      <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
        <h4 className="font-medium text-gray-700 mb-3">Prepared By</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input
              type="text"
              value={formData.preparedByPage1Name}
              onChange={(e) => handleInputChange('preparedByPage1Name', e.target.value)}
              placeholder="e.g., JAVESSA HENRY"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title/Position</label>
            <input
              type="text"
              value={formData.preparedByPage1Title}
              onChange={(e) => handleInputChange('preparedByPage1Title', e.target.value)}
              placeholder="e.g., Admin Officer II"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>
    </div>
  );

  // Page 2 - Confirm New Request Against Procurement Plan
  const Page2Content = () => (
    <div className="space-y-6">
      <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-4">
        <h2 className="font-bold text-green-800">
          100.01.02/03/04/05/06/07/08a - Confirm New Request Against Procurement Plan
        </h2>
        <p className="text-sm text-green-600">Prepared by Agency Procurement Officer (PO)</p>
      </div>

      <CommonHeaderSection pageNumber={2} />

      {/* Planned, Funded, and Committed Procurement */}
      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <h4 className="font-medium text-gray-700 mb-3">Planned, Funded, and Committed Procurement (Tick Three)</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.plannedProcurement}
                onChange={() => handleCheckboxChange('plannedProcurement')}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">Planned Procurement</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.unplannedProcurement}
                onChange={() => handleCheckboxChange('unplannedProcurement')}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">Unplanned Procurement</span>
            </label>
          </div>
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.fundsAdequate}
                onChange={() => handleCheckboxChange('fundsAdequate')}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">Funds Adequate</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.fundsInadequate}
                onChange={() => handleCheckboxChange('fundsInadequate')}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">Funds Inadequate</span>
            </label>
          </div>
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.fundsCommitted}
                onChange={() => handleCheckboxChange('fundsCommitted')}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">Funds Committed</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.fundsUncommitted}
                onChange={() => handleCheckboxChange('fundsUncommitted')}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">Funds Uncommitted</span>
            </label>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Procurement Plan Estimated Cost ($)
            </label>
            <input
              type="text"
              value={formData.procurementPlanEstimatedCost}
              onChange={(e) => handleInputChange('procurementPlanEstimatedCost', e.target.value)}
              placeholder="e.g., 1,959,525.54"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Committed Amount & Reference Number
            </label>
            <input
              type="text"
              value={formData.committedAmountRefNumber}
              onChange={(e) => handleInputChange('committedAmountRefNumber', e.target.value)}
              placeholder="Enter committed amount and reference number"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Source of Funds */}
      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Source of Funds (Tick One)
        </label>
        <div className="flex flex-wrap gap-4 mb-4">
          {sourcesOfFunds.map(source => (
            <label key={source.value} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="sourceOfFunds"
                value={source.value}
                checked={formData.sourceOfFunds === source.value}
                onChange={(e) => handleInputChange('sourceOfFunds', e.target.value)}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">{source.label}</span>
            </label>
          ))}
        </div>
        {(formData.sourceOfFunds === 'development_partner' || formData.sourceOfFunds === 'co_funded') && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Development Partner Name
              </label>
              <input
                type="text"
                value={formData.developmentPartnerName}
                onChange={(e) => handleInputChange('developmentPartnerName', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Project Code & Name
              </label>
              <input
                type="text"
                value={formData.projectCodeName}
                onChange={(e) => handleInputChange('projectCodeName', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        )}
      </div>

      {/* Procurement Type & Method (same as Page 1) */}
      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Procurement Type (Tick One)
        </label>
        <div className="flex flex-wrap gap-4">
          {procurementTypes.map(type => (
            <label key={type.value} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="procurementType2"
                value={type.value}
                checked={formData.procurementType === type.value}
                onChange={(e) => handleInputChange('procurementType', e.target.value)}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">{type.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Procurement Method (Tick One)
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {procurementMethods.map(method => (
            <label key={method.value} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="procurementMethod2"
                value={method.value}
                checked={formData.procurementMethod === method.value}
                onChange={(e) => handleInputChange('procurementMethod', e.target.value)}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">{method.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Interim Procurement Request Observations */}
      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Interim Procurement Request Observations
          <span className="text-xs text-gray-500 ml-2">(Accepts copy/paste from Excel or Word)</span>
        </label>
        <textarea
          value={formData.interimObservationsPage2}
          onChange={(e) => handleInputChange('interimObservationsPage2', e.target.value)}
          rows={10}
          placeholder="Enter interim procurement request observations. Tables and formatted text from Excel/Word can be pasted directly..."
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
        />
      </div>

      {/* Prepared By Section */}
      <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
        <h4 className="font-medium text-gray-700 mb-3">Prepared By</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input
              type="text"
              value={formData.preparedByPage2Name}
              onChange={(e) => handleInputChange('preparedByPage2Name', e.target.value)}
              placeholder="e.g., ANDREW HING"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title/Position</label>
            <input
              type="text"
              value={formData.preparedByPage2Title}
              onChange={(e) => handleInputChange('preparedByPage2Title', e.target.value)}
              placeholder="e.g., Procurement Officer"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>
    </div>
  );

  // Page 3 - Sign Interim New Procurement Request (RO)
  const Page3Content = () => (
    <div className="space-y-6">
      <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-4">
        <h2 className="font-bold text-yellow-800">
          100.01.09a - Sign Interim New Procurement Request
        </h2>
        <p className="text-sm text-yellow-600">Prepared by Agency Requesting Officer (RO)</p>
      </div>

      <CommonHeaderSection pageNumber={3} />

      {/* Planned, Funded, and Committed Procurement (same as Page 2) */}
      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <h4 className="font-medium text-gray-700 mb-3">Planned, Funded, and Committed Procurement (Tick Three)</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.plannedProcurement}
                onChange={() => handleCheckboxChange('plannedProcurement')}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">Planned Procurement</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.unplannedProcurement}
                onChange={() => handleCheckboxChange('unplannedProcurement')}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">Unplanned Procurement</span>
            </label>
          </div>
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.fundsAdequate}
                onChange={() => handleCheckboxChange('fundsAdequate')}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">Funds Adequate</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.fundsInadequate}
                onChange={() => handleCheckboxChange('fundsInadequate')}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">Funds Inadequate</span>
            </label>
          </div>
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.fundsCommitted}
                onChange={() => handleCheckboxChange('fundsCommitted')}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">Funds Committed</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.fundsUncommitted}
                onChange={() => handleCheckboxChange('fundsUncommitted')}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">Funds Uncommitted</span>
            </label>
          </div>
        </div>
      </div>

      {/* Proceed with Procurement Request */}
      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Proceed with Procurement Request (Tick One)
        </label>
        <div className="flex gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="proceedWithRequest3"
              checked={formData.proceedWithRequest}
              onChange={() => {
                handleInputChange('proceedWithRequest', true);
                handleInputChange('stopRequest', false);
              }}
              className="w-4 h-4 text-blue-600"
            />
            <span className="text-sm text-gray-700">Proceed with Procurement Request</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="proceedWithRequest3"
              checked={formData.stopRequest}
              onChange={() => {
                handleInputChange('stopRequest', true);
                handleInputChange('proceedWithRequest', false);
              }}
              className="w-4 h-4 text-blue-600"
            />
            <span className="text-sm text-gray-700">Stop Procurement Request</span>
          </label>
        </div>
      </div>

      {/* Interim Procurement Request Observations */}
      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Interim Procurement Request Observations
          <span className="text-xs text-gray-500 ml-2">(Accepts copy/paste from Excel or Word)</span>
        </label>
        <textarea
          value={formData.interimObservationsPage3}
          onChange={(e) => handleInputChange('interimObservationsPage3', e.target.value)}
          rows={10}
          placeholder="Enter interim procurement request observations for RO review..."
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
        />
      </div>

      {/* Prepared By Section */}
      <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
        <h4 className="font-medium text-gray-700 mb-3">Prepared By</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input
              type="text"
              value={formData.preparedByPage3Name}
              onChange={(e) => handleInputChange('preparedByPage3Name', e.target.value)}
              placeholder="e.g., JAVESSA HENRY"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title/Position</label>
            <input
              type="text"
              value={formData.preparedByPage3Title}
              onChange={(e) => handleInputChange('preparedByPage3Title', e.target.value)}
              placeholder="e.g., Admin Officer II"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>
    </div>
  );

  // Page 4 - Proceed with New Interim Procurement Request (PM)
  const Page4Content = () => (
    <div className="space-y-6">
      <div className="bg-purple-50 border-l-4 border-purple-500 p-4 mb-4">
        <h2 className="font-bold text-purple-800">
          100.01.10/11/12a - Proceed with New Interim Procurement Request through to Process Interim Request
        </h2>
        <p className="text-sm text-purple-600">Prepared by Agency Procurement Manager (PM)</p>
      </div>

      <CommonHeaderSection pageNumber={4} />

      {/* Planned, Funded, and Committed Procurement */}
      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <h4 className="font-medium text-gray-700 mb-3">Planned, Funded, and Committed Procurement (Tick Three)</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.plannedProcurement}
                onChange={() => handleCheckboxChange('plannedProcurement')}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">Planned Procurement</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.unplannedProcurement}
                onChange={() => handleCheckboxChange('unplannedProcurement')}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">Unplanned Procurement</span>
            </label>
          </div>
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.fundsAdequate}
                onChange={() => handleCheckboxChange('fundsAdequate')}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">Funds Adequate</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.fundsInadequate}
                onChange={() => handleCheckboxChange('fundsInadequate')}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">Funds Inadequate</span>
            </label>
          </div>
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.fundsCommitted}
                onChange={() => handleCheckboxChange('fundsCommitted')}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">Funds Committed</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.fundsUncommitted}
                onChange={() => handleCheckboxChange('fundsUncommitted')}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">Funds Uncommitted</span>
            </label>
          </div>
        </div>
      </div>

      {/* Proceed with Procurement Request */}
      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Proceed with Procurement Request (Tick One)
        </label>
        <div className="flex gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="proceedWithRequest4"
              checked={formData.proceedWithRequest}
              onChange={() => {
                handleInputChange('proceedWithRequest', true);
                handleInputChange('stopRequest', false);
              }}
              className="w-4 h-4 text-blue-600"
            />
            <span className="text-sm text-gray-700">Proceed with Procurement Request</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="proceedWithRequest4"
              checked={formData.stopRequest}
              onChange={() => {
                handleInputChange('stopRequest', true);
                handleInputChange('proceedWithRequest', false);
              }}
              className="w-4 h-4 text-blue-600"
            />
            <span className="text-sm text-gray-700">Stop Procurement Request</span>
          </label>
        </div>
      </div>

      {/* Stop/Process Interim Procurement Request Observations */}
      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Stop/Process Interim Procurement Request Observations
          <span className="text-xs text-gray-500 ml-2">(Accepts copy/paste from Excel or Word)</span>
        </label>
        <textarea
          value={formData.stopProcessInterimObservationsPage4}
          onChange={(e) => handleInputChange('stopProcessInterimObservationsPage4', e.target.value)}
          rows={10}
          placeholder="Enter stop/process interim procurement request observations..."
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
        />
      </div>

      {/* Prepared By Section */}
      <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
        <h4 className="font-medium text-gray-700 mb-3">Prepared By</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input
              type="text"
              value={formData.preparedByPage4Name}
              onChange={(e) => handleInputChange('preparedByPage4Name', e.target.value)}
              placeholder="e.g., KHEMRAJ TULSIE"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title/Position</label>
            <input
              type="text"
              value={formData.preparedByPage4Title}
              onChange={(e) => handleInputChange('preparedByPage4Title', e.target.value)}
              placeholder="e.g., Procurement Specialist"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>
    </div>
  );

  // Page 5 - Approve New Procurement Request (Entity Head)
  const Page5Content = () => (
    <div className="space-y-6">
      <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4">
        <h2 className="font-bold text-red-800">
          100.01.13a - Approve New Procurement Request
        </h2>
        <p className="text-sm text-red-600">Prepared by Procuring Entity Head</p>
      </div>

      <CommonHeaderSection pageNumber={5} />

      {/* Planned, Funded, and Committed Procurement */}
      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <h4 className="font-medium text-gray-700 mb-3">Planned, Funded, and Committed Procurement (Tick Three)</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.plannedProcurement}
                onChange={() => handleCheckboxChange('plannedProcurement')}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">Planned Procurement</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.unplannedProcurement}
                onChange={() => handleCheckboxChange('unplannedProcurement')}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">Unplanned Procurement</span>
            </label>
          </div>
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.fundsAdequate}
                onChange={() => handleCheckboxChange('fundsAdequate')}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">Funds Adequate</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.fundsInadequate}
                onChange={() => handleCheckboxChange('fundsInadequate')}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">Funds Inadequate</span>
            </label>
          </div>
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.fundsCommitted}
                onChange={() => handleCheckboxChange('fundsCommitted')}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">Funds Committed</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.fundsUncommitted}
                onChange={() => handleCheckboxChange('fundsUncommitted')}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">Funds Uncommitted</span>
            </label>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Procurement Plan Estimated Cost ($)
            </label>
            <input
              type="text"
              value={formData.procurementPlanEstimatedCost}
              onChange={(e) => handleInputChange('procurementPlanEstimatedCost', e.target.value)}
              placeholder="e.g., 831,090.00"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Proceed with New Procurement Request */}
      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Proceed with New Procurement Request (Tick One)
        </label>
        <div className="flex gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="proceedWithRequest5"
              checked={formData.proceedWithRequest}
              onChange={() => {
                handleInputChange('proceedWithRequest', true);
                handleInputChange('stopRequest', false);
              }}
              className="w-4 h-4 text-blue-600"
            />
            <span className="text-sm text-gray-700">Proceed with Procurement Request</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="proceedWithRequest5"
              checked={formData.stopRequest}
              onChange={() => {
                handleInputChange('stopRequest', true);
                handleInputChange('proceedWithRequest', false);
              }}
              className="w-4 h-4 text-blue-600"
            />
            <span className="text-sm text-gray-700">Stop Procurement Request</span>
          </label>
        </div>
      </div>

      {/* Stop/Process New Procurement Request Observations */}
      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Stop/Process New Procurement Request Observations
          <span className="text-xs text-gray-500 ml-2">(Accepts copy/paste from Excel or Word)</span>
        </label>
        <textarea
          value={formData.stopProcessNewObservationsPage5}
          onChange={(e) => handleInputChange('stopProcessNewObservationsPage5', e.target.value)}
          rows={10}
          placeholder="Enter stop/process new procurement request observations for Entity Head approval..."
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
        />
      </div>

      {/* Prepared By Section */}
      <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
        <h4 className="font-medium text-gray-700 mb-3">Prepared By</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input
              type="text"
              value={formData.preparedByPage5Name}
              onChange={(e) => handleInputChange('preparedByPage5Name', e.target.value)}
              placeholder="e.g., ERROL LA CRUEZ"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title/Position</label>
            <input
              type="text"
              value={formData.preparedByPage5Title}
              onChange={(e) => handleInputChange('preparedByPage5Title', e.target.value)}
              placeholder="e.g., Chief Statistician"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderPageContent = () => {
    switch (activeTab) {
      case 1: return <Page1Content />;
      case 2: return <Page2Content />;
      case 3: return <Page3Content />;
      case 4: return <Page4Content />;
      case 5: return <Page5Content />;
      default: return <Page1Content />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                <FileText className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">NPTA Request Form Dashboard</h1>
                <p className="text-sm text-gray-500">Bureau of Statistics - Procurement Unit</p>
              </div>
            </div>
            
            <button
              onClick={generateDocument}
              disabled={isGenerating}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGenerating ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Download className="w-5 h-5" />
                  Generate Word Document
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <div className="fixed top-20 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 z-50 animate-pulse">
          <FileCheck className="w-5 h-5" />
          Document generated successfully!
        </div>
      )}

      {/* Tab Navigation */}
      <div className="max-w-7xl mx-auto px-4 pt-6">
        <div className="bg-white rounded-t-xl shadow-sm border border-gray-200 border-b-0">
          <div className="flex overflow-x-auto">
            {[1, 2, 3, 4, 5].map((page) => (
              <button
                key={page}
                onClick={() => setActiveTab(page)}
                className={`flex-1 min-w-max px-6 py-4 text-sm font-medium transition-colors border-b-2 ${
                  activeTab === page
                    ? 'border-blue-600 text-blue-600 bg-blue-50'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                    activeTab === page ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {page}
                  </span>
                  Page {page} of 5
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Form Content */}
      <div className="max-w-7xl mx-auto px-4 pb-8">
        <div className="bg-white rounded-b-xl shadow-sm border border-gray-200 border-t-0 p-6">
          {renderPageContent()}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="max-w-7xl mx-auto px-4 pb-8">
        <div className="flex justify-between">
          <button
            onClick={() => setActiveTab(prev => Math.max(1, prev - 1))}
            disabled={activeTab === 1}
            className="flex items-center gap-2 px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronUp className="w-5 h-5 rotate-90" />
            Previous Page
          </button>
          
          <button
            onClick={() => setActiveTab(prev => Math.min(5, prev + 1))}
            disabled={activeTab === 5}
            className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next Page
            <ChevronDown className="w-5 h-5 -rotate-90" />
          </button>
        </div>
      </div>
    </div>
  );
}
