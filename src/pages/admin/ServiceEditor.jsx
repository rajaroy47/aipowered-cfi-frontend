// src/pages/admin/ServiceEditor.jsx

import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  FiSave, 
  FiX, 
  FiArrowLeft, 
  FiUpload, 
  FiTrash2,
  FiPlus,
  FiMove,
  FiEye,
  FiEyeOff,
  FiCopy,
  FiEdit,
  FiGrid,
  FiList,
  FiTable,
  FiCheckSquare,
  FiHelpCircle,
  FiClock,
  FiStar,
  FiUsers,
  FiFileText,
  FiPlay,
  FiBarChart2,
  FiChevronDown,
  FiChevronUp,
  FiDollarSign,
  FiInfo
} from 'react-icons/fi';
import AdminLayout from './AdminLayout';
import { adminApi } from '../../api/adminApi';
import showToast from '../../components/common/Toast';

// import LexicalEditor from '../../components/editor/LexicalEditor';
import RichTextEditor from '../../components/editor/RichTextEditor';

const ServiceEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [expandedSections, setExpandedSections] = useState({});
  const [service, setService] = useState({
    name: '',
    category: '',
    shortDescription: '',
    longDescription: '',
    thumbnailImage: '',
    serviceImage: '',
    sideImage: '',
    hero: {
      title: '',
      tagline: '',
      backgroundImage: '',
      primaryCTA: { label: 'Get Started', url: '' },
      secondaryCTA: { label: '', url: '' },
      quickFacts: []
    },
    sections: [],
    sidebarCards: [],
    seo: {
      metaTitle: '',
      metaDescription: '',
      metaKeywords: [],
      canonicalUrl: '',
      ogImage: '',
      schemaMarkup: ''
    },
    flags: {
      isPopular: false,
      isActive: true,
      isFeatured: false,
      isNew: false
    },
    metrics: {
      rating: 5,
      reviewsCount: 0,
      totalUsersServed: '0'
    },
    benefits: []
  });

  const [activeTab, setActiveTab] = useState('basic');

  useEffect(() => {
    if (id && id !== 'create') {
      fetchService();
    }
  }, [id]);

  const fetchService = async () => {
    try {
      setLoading(true);
      const response = await adminApi.getService(id);
      console.log('Service data:', response);
      
      let serviceData = {};
      if (response?.data?.data) {
        serviceData = response.data.data;
      } else if (response?.data) {
        serviceData = response.data;
      } else if (response) {
        serviceData = response;
      }
      
      // Extract benefits from sections if not present
      let benefits = serviceData.benefits || [];
      if (benefits.length === 0 && serviceData.sections) {
        const benefitsSection = serviceData.sections.find(s => s.type === 'grid' && s.title?.toLowerCase().includes('benefit'));
        if (benefitsSection && benefitsSection.items) {
          benefits = benefitsSection.items.map(item => item.title);
        }
      }
      
      setService({
        ...service,
        ...serviceData,
        hero: serviceData.hero || { quickFacts: [] },
        sections: serviceData.sections || [],
        sidebarCards: serviceData.sidebarCards || [],
        seo: serviceData.seo || {},
        flags: serviceData.flags || {},
        metrics: serviceData.metrics || {},
        benefits: benefits
      });
      
      // Expand all sections initially
      const expanded = {};
      (serviceData.sections || []).forEach((section, idx) => {
        expanded[idx] = true;
      });
      setExpandedSections(expanded);
      
    } catch (error) {
      console.error('Error fetching service:', error);
      showToast.error('Failed to load service');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      
      // Clean up sections - remove empty fields
      const cleanedSections = service.sections.map(section => {
        const clean = { ...section };
        if (section.type === 'richtext' && !section.richTextContent) {
          clean.richTextContent = '';
        }
        if (section.type === 'grid' && (!section.items || section.items.length === 0)) {
          clean.items = [];
        }
        if (section.type === 'table' && !section.tableData) {
          clean.tableData = null;
        }
        if (section.type === 'accordion' && (!section.accordionItems || section.accordionItems.length === 0)) {
          clean.accordionItems = [];
        }
        if (section.type === 'checklist' && (!section.checklistItems || section.checklistItems.length === 0)) {
          clean.checklistItems = [];
        }
        return clean;
      });
      
      const data = {
        name: service.name,
        category: service.category,
        shortDescription: service.shortDescription,
        longDescription: service.longDescription || service.shortDescription,
        thumbnailImage: service.thumbnailImage,
        serviceImage: service.serviceImage,
        sideImage: service.sideImage,
        hero: service.hero,
        sections: cleanedSections,
        sidebarCards: service.sidebarCards,
        seo: service.seo,
        flags: service.flags,
        metrics: service.metrics,
        benefits: service.benefits
      };

      if (id && id !== 'create') {
        await adminApi.updateService(id, data);
        showToast.success('Service updated successfully');
      } else {
        const response = await adminApi.createService(data);
        showToast.success('Service created successfully');
        navigate('/admin/services');
        return;
      }
      
    } catch (error) {
      console.error('Error saving service:', error);
      showToast.error(error.response?.data?.message || 'Failed to save service');
    } finally {
      setSaving(false);
    }
  };

  // Section types
  const sectionTypes = [
    { value: 'richtext', label: 'Rich Text', icon: FiFileText, description: 'HTML content with formatting' },
    { value: 'grid', label: 'Grid / Cards', icon: FiGrid, description: 'Items in a grid layout' },
    { value: 'list', label: 'List', icon: FiList, description: 'Simple list items' },
    { value: 'table', label: 'Table', icon: FiTable, description: 'Data table with rows and columns' },
    { value: 'checklist', label: 'Checklist', icon: FiCheckSquare, description: 'Checkable list items' },
    { value: 'accordion', label: 'Accordion / FAQ', icon: FiHelpCircle, description: 'Expandable Q&A sections' },
    { value: 'timeline', label: 'Timeline', icon: FiClock, description: 'Step by step process' },
    { value: 'testimonial', label: 'Testimonial', icon: FiStar, description: 'Customer reviews' },
    { value: 'statistics', label: 'Statistics', icon: FiBarChart2, description: 'Number stats' },
    { value: 'video', label: 'Video', icon: FiPlay, description: 'Embedded video' },
    { value: 'cta-block', label: 'CTA Block', icon: FiDollarSign, description: 'Call to action block' }
  ];

  const addSection = () => {
    const newSection = {
      id: `section_${Date.now()}`,
      title: 'New Section',
      subtitle: '',
      type: 'richtext',
      richTextContent: '',
      items: [],
      accordionItems: [],
      checklistItems: [],
      tableData: null,
      videoUrl: '',
      button: { label: '', url: '' },
      order: service.sections.length + 1,
      visible: true,
      styles: { backgroundColor: '#ffffff', layoutWidth: 'normal', className: '' }
    };
    setService({ ...service, sections: [...service.sections, newSection] });
    // Expand the new section
    setExpandedSections({ ...expandedSections, [service.sections.length]: true });
  };

  const updateSection = (index, updates) => {
    const updatedSections = [...service.sections];
    updatedSections[index] = { ...updatedSections[index], ...updates };
    setService({ ...service, sections: updatedSections });
  };

  const deleteSection = (index) => {
    if (window.confirm('Delete this section?')) {
      const updatedSections = service.sections.filter((_, i) => i !== index);
      setService({ ...service, sections: updatedSections });
      // Remove from expanded
      const newExpanded = { ...expandedSections };
      delete newExpanded[index];
      setExpandedSections(newExpanded);
    }
  };

  const moveSection = (index, direction) => {
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= service.sections.length) return;
    const updatedSections = [...service.sections];
    [updatedSections[index], updatedSections[newIndex]] = [updatedSections[newIndex], updatedSections[index]];
    setService({ ...service, sections: updatedSections });
  };

  const toggleSectionVisibility = (index) => {
    const updatedSections = [...service.sections];
    updatedSections[index] = { ...updatedSections[index], visible: !updatedSections[index].visible };
    setService({ ...service, sections: updatedSections });
  };

  const toggleSectionExpand = (index) => {
    setExpandedSections({ ...expandedSections, [index]: !expandedSections[index] });
  };

  // Render section editor based on type
  const renderSectionEditor = (section, index) => {
    switch (section.type) {
      case 'richtext':
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-medium text-slate-500">
          Content
        </label>
        <span className="text-xs text-slate-400">Rich Text Editor</span>
      </div>
      <RichTextEditor
        value={section.richTextContent || ''}
        onChange={(html) => updateSection(index, { richTextContent: html })}
        placeholder="Write your content here..."
        minHeight={300}
        enableFullscreen={true}
        enablePreview={true}
        enableHistory={true}
        enableImageUpload={true}
        enableLink={true}
      />
    </div>
  );
      
      case 'grid':
      case 'list':
      case 'timeline':
      case 'testimonial':
      case 'statistics':
        return (
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs font-medium text-slate-500">{section.items?.length || 0} items</span>
              <button
                onClick={() => {
                  const newItems = [...(section.items || [])];
                  newItems.push({ 
                    title: '', 
                    subtitle: '', 
                    description: '', 
                    icon: '', 
                    badge: '', 
                    image: '',
                    link: { label: '', url: '' }
                  });
                  updateSection(index, { items: newItems });
                }}
                className="text-xs text-blue-600 hover:text-blue-700 font-medium"
              >
                + Add Item
              </button>
            </div>
            {(section.items || []).map((item, idx) => (
              <div key={idx} className="border border-slate-200 rounded-lg p-3 bg-slate-50">
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={item.title || ''}
                    onChange={(e) => {
                      const newItems = [...(section.items || [])];
                      newItems[idx] = { ...newItems[idx], title: e.target.value };
                      updateSection(index, { items: newItems });
                    }}
                    placeholder="Title"
                    className="px-2 py-1 border border-slate-200 rounded text-sm"
                  />
                  <input
                    type="text"
                    value={item.subtitle || ''}
                    onChange={(e) => {
                      const newItems = [...(section.items || [])];
                      newItems[idx] = { ...newItems[idx], subtitle: e.target.value };
                      updateSection(index, { items: newItems });
                    }}
                    placeholder="Subtitle"
                    className="px-2 py-1 border border-slate-200 rounded text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  <input
                    type="text"
                    value={item.icon || ''}
                    onChange={(e) => {
                      const newItems = [...(section.items || [])];
                      newItems[idx] = { ...newItems[idx], icon: e.target.value };
                      updateSection(index, { items: newItems });
                    }}
                    placeholder="Icon (e.g., FiStar)"
                    className="px-2 py-1 border border-slate-200 rounded text-sm"
                  />
                  <input
                    type="text"
                    value={item.badge || ''}
                    onChange={(e) => {
                      const newItems = [...(section.items || [])];
                      newItems[idx] = { ...newItems[idx], badge: e.target.value };
                      updateSection(index, { items: newItems });
                    }}
                    placeholder="Badge"
                    className="px-2 py-1 border border-slate-200 rounded text-sm"
                  />
                </div>
                <textarea
                  value={item.description || ''}
                  onChange={(e) => {
                    const newItems = [...(section.items || [])];
                    newItems[idx] = { ...newItems[idx], description: e.target.value };
                    updateSection(index, { items: newItems });
                  }}
                  rows={2}
                  placeholder="Description"
                  className="w-full px-2 py-1 border border-slate-200 rounded text-sm mt-2"
                />
                <div className="flex gap-2 mt-2">
                  <input
                    type="text"
                    value={item.link?.label || ''}
                    onChange={(e) => {
                      const newItems = [...(section.items || [])];
                      newItems[idx] = { ...newItems[idx], link: { ...newItems[idx].link, label: e.target.value } };
                      updateSection(index, { items: newItems });
                    }}
                    placeholder="Link Label"
                    className="flex-1 px-2 py-1 border border-slate-200 rounded text-sm"
                  />
                  <input
                    type="text"
                    value={item.link?.url || ''}
                    onChange={(e) => {
                      const newItems = [...(section.items || [])];
                      newItems[idx] = { ...newItems[idx], link: { ...newItems[idx].link, url: e.target.value } };
                      updateSection(index, { items: newItems });
                    }}
                    placeholder="Link URL"
                    className="flex-1 px-2 py-1 border border-slate-200 rounded text-sm"
                  />
                </div>
                <button
                  onClick={() => {
                    const newItems = (section.items || []).filter((_, i) => i !== idx);
                    updateSection(index, { items: newItems });
                  }}
                  className="text-xs text-red-500 mt-2 hover:text-red-700"
                >
                  Remove Item
                </button>
              </div>
            ))}
          </div>
        );
      
      case 'table':
        return (
          <div className="space-y-3">
            <div className="flex gap-2">
              <input
                type="text"
                value={section.tableData?.caption || ''}
                onChange={(e) => {
                  const newTable = { ...(section.tableData || { headers: [], rows: [] }), caption: e.target.value };
                  updateSection(index, { tableData: newTable });
                }}
                placeholder="Table Caption"
                className="flex-1 px-2 py-1 border border-slate-200 rounded text-sm"
              />
              <label className="flex items-center gap-1 text-sm">
                <input
                  type="checkbox"
                  checked={section.tableData?.searchable || false}
                  onChange={(e) => {
                    const newTable = { ...(section.tableData || { headers: [], rows: [] }), searchable: e.target.checked };
                    updateSection(index, { tableData: newTable });
                  }}
                />
                Searchable
              </label>
            </div>
            
            {/* Headers */}
            <div>
              <label className="text-xs font-medium text-slate-500">Headers</label>
              <div className="flex flex-wrap gap-2 mt-1">
                {(section.tableData?.headers || []).map((header, idx) => (
                  <div key={idx} className="flex items-center gap-1">
                    <input
                      type="text"
                      value={header}
                      onChange={(e) => {
                        const newHeaders = [...(section.tableData?.headers || [])];
                        newHeaders[idx] = e.target.value;
                        const newTable = { ...(section.tableData || { headers: [], rows: [] }), headers: newHeaders };
                        updateSection(index, { tableData: newTable });
                      }}
                      className="px-2 py-1 border border-slate-200 rounded text-sm w-32"
                      placeholder={`Column ${idx + 1}`}
                    />
                    <button
                      onClick={() => {
                        const newHeaders = (section.tableData?.headers || []).filter((_, i) => i !== idx);
                        const newRows = (section.tableData?.rows || []).map(row => ({
                          ...row,
                          cells: row.cells.filter((_, i) => i !== idx)
                        }));
                        const newTable = { ...(section.tableData || { headers: [], rows: [] }), headers: newHeaders, rows: newRows };
                        updateSection(index, { tableData: newTable });
                      }}
                      className="text-red-500 text-xs"
                    >
                      ×
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => {
                    const newHeaders = [...(section.tableData?.headers || []), `Column ${(section.tableData?.headers?.length || 0) + 1}`];
                    const newRows = (section.tableData?.rows || []).map(row => ({
                      ...row,
                      cells: [...row.cells, '']
                    }));
                    const newTable = { 
                      ...(section.tableData || { headers: [], rows: [] }), 
                      headers: newHeaders, 
                      rows: newRows.length > 0 ? newRows : [{ cells: [''] }] 
                    };
                    updateSection(index, { tableData: newTable });
                  }}
                  className="text-xs text-blue-600"
                >
                  + Add Column
                </button>
              </div>
            </div>
            
            {/* Rows */}
            <div>
              <label className="text-xs font-medium text-slate-500">Rows</label>
              <div className="space-y-2 mt-1">
                {(section.tableData?.rows || []).map((row, rowIdx) => (
                  <div key={rowIdx} className="flex items-center gap-2">
                    {(row.cells || []).map((cell, cellIdx) => (
                      <input
                        key={cellIdx}
                        type="text"
                        value={cell}
                        onChange={(e) => {
                          const newRows = [...(section.tableData?.rows || [])];
                          newRows[rowIdx].cells[cellIdx] = e.target.value;
                          const newTable = { ...(section.tableData || { headers: [], rows: [] }), rows: newRows };
                          updateSection(index, { tableData: newTable });
                        }}
                        className="flex-1 px-2 py-1 border border-slate-200 rounded text-sm"
                        placeholder={`Row ${rowIdx + 1}, Col ${cellIdx + 1}`}
                      />
                    ))}
                    <button
                      onClick={() => {
                        const newRows = (section.tableData?.rows || []).filter((_, i) => i !== rowIdx);
                        const newTable = { ...(section.tableData || { headers: [], rows: [] }), rows: newRows };
                        updateSection(index, { tableData: newTable });
                      }}
                      className="text-red-500 text-xs"
                    >
                      ×
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => {
                    const numCols = section.tableData?.headers?.length || 1;
                    const newRows = [...(section.tableData?.rows || [])];
                    newRows.push({ cells: Array(numCols).fill('') });
                    const newTable = { ...(section.tableData || { headers: [], rows: [] }), rows: newRows };
                    updateSection(index, { tableData: newTable });
                  }}
                  className="text-xs text-blue-600"
                >
                  + Add Row
                </button>
              </div>
            </div>
          </div>
        );
      
      case 'accordion':
        return (
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs font-medium text-slate-500">{section.accordionItems?.length || 0} items</span>
              <button
                onClick={() => {
                  const newItems = [...(section.accordionItems || [])];
                  newItems.push({ question: '', answer: '', badge: '' });
                  updateSection(index, { accordionItems: newItems });
                }}
                className="text-xs text-blue-600 hover:text-blue-700 font-medium"
              >
                + Add FAQ
              </button>
            </div>
            {(section.accordionItems || []).map((item, idx) => (
              <div key={idx} className="border border-slate-200 rounded-lg p-3 bg-slate-50">
                <input
                  type="text"
                  value={item.question || ''}
                  onChange={(e) => {
                    const newItems = [...(section.accordionItems || [])];
                    newItems[idx] = { ...newItems[idx], question: e.target.value };
                    updateSection(index, { accordionItems: newItems });
                  }}
                  placeholder="Question"
                  className="w-full px-2 py-1 border border-slate-200 rounded text-sm mb-2"
                />
                <textarea
                  value={item.answer || ''}
                  onChange={(e) => {
                    const newItems = [...(section.accordionItems || [])];
                    newItems[idx] = { ...newItems[idx], answer: e.target.value };
                    updateSection(index, { accordionItems: newItems });
                  }}
                  rows={3}
                  placeholder="Answer"
                  className="w-full px-2 py-1 border border-slate-200 rounded text-sm"
                />
                <input
                  type="text"
                  value={item.badge || ''}
                  onChange={(e) => {
                    const newItems = [...(section.accordionItems || [])];
                    newItems[idx] = { ...newItems[idx], badge: e.target.value };
                    updateSection(index, { accordionItems: newItems });
                  }}
                  placeholder="Badge (e.g., Popular)"
                  className="w-full px-2 py-1 border border-slate-200 rounded text-sm mt-2"
                />
                <button
                  onClick={() => {
                    const newItems = (section.accordionItems || []).filter((_, i) => i !== idx);
                    updateSection(index, { accordionItems: newItems });
                  }}
                  className="text-xs text-red-500 mt-2"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        );
      
      case 'checklist':
        return (
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-medium text-slate-500">{section.checklistItems?.length || 0} items</span>
              <button
                onClick={() => {
                  const newItems = [...(section.checklistItems || [])];
                  newItems.push({ text: '', checked: true });
                  updateSection(index, { checklistItems: newItems });
                }}
                className="text-xs text-blue-600 hover:text-blue-700 font-medium"
              >
                + Add Item
              </button>
            </div>
            {(section.checklistItems || []).map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={item.checked || false}
                  onChange={(e) => {
                    const newItems = [...(section.checklistItems || [])];
                    newItems[idx] = { ...newItems[idx], checked: e.target.checked };
                    updateSection(index, { checklistItems: newItems });
                  }}
                  className="w-4 h-4 rounded border-slate-300"
                />
                <input
                  type="text"
                  value={item.text || ''}
                  onChange={(e) => {
                    const newItems = [...(section.checklistItems || [])];
                    newItems[idx] = { ...newItems[idx], text: e.target.value };
                    updateSection(index, { checklistItems: newItems });
                  }}
                  placeholder="Checklist item"
                  className="flex-1 px-2 py-1 border border-slate-200 rounded text-sm"
                />
                <button
                  onClick={() => {
                    const newItems = (section.checklistItems || []).filter((_, i) => i !== idx);
                    updateSection(index, { checklistItems: newItems });
                  }}
                  className="text-red-500 text-xs"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        );
      
      case 'video':
        return (
          <div className="space-y-3">
            <input
              type="text"
              value={section.videoUrl || ''}
              onChange={(e) => updateSection(index, { videoUrl: e.target.value })}
              placeholder="YouTube embed URL (e.g., https://www.youtube.com/embed/...)"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
            />
            <textarea
              value={section.richTextContent || ''}
              onChange={(e) => updateSection(index, { richTextContent: e.target.value })}
              rows={3}
              placeholder="Video description"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
            />
          </div>
        );
      
      case 'cta-block':
        return (
          <div className="space-y-3">
            <textarea
              value={section.richTextContent || ''}
              onChange={(e) => updateSection(index, { richTextContent: e.target.value })}
              rows={4}
              placeholder="CTA Content (HTML)"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={section.button?.label || ''}
                onChange={(e) => {
                  const newButton = { ...(section.button || { label: '', url: '' }), label: e.target.value };
                  updateSection(index, { button: newButton });
                }}
                placeholder="Button Label"
                className="px-3 py-2 border border-slate-200 rounded-lg text-sm"
              />
              <input
                type="text"
                value={section.button?.url || ''}
                onChange={(e) => {
                  const newButton = { ...(section.button || { label: '', url: '' }), url: e.target.value };
                  updateSection(index, { button: newButton });
                }}
                placeholder="Button URL"
                className="px-3 py-2 border border-slate-200 rounded-lg text-sm"
              />
            </div>
          </div>
        );
      
      default:
        return <p className="text-sm text-slate-500">No editor available for this section type</p>;
    }
  };

  // Add sidebar card
  const addSidebarCard = () => {
    const newCard = {
      title: 'New Card',
      type: 'cta-form',
      description: '',
      buttonText: 'Learn More',
      buttonLink: '',
      items: [],
      icon: '',
      image: '',
      order: service.sidebarCards.length + 1,
      visible: true
    };
    setService({ ...service, sidebarCards: [...service.sidebarCards, newCard] });
  };

  const updateSidebarCard = (index, updates) => {
    const updatedCards = [...service.sidebarCards];
    updatedCards[index] = { ...updatedCards[index], ...updates };
    setService({ ...service, sidebarCards: updatedCards });
  };

  const deleteSidebarCard = (index) => {
    if (window.confirm('Delete this sidebar card?')) {
      const updatedCards = service.sidebarCards.filter((_, i) => i !== index);
      setService({ ...service, sidebarCards: updatedCards });
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <button
              onClick={() => navigate('/admin/services')}
              className="flex items-center gap-2 text-slate-500 hover:text-slate-700 mb-2 transition-colors"
            >
              <FiArrowLeft />
              Back to Services
            </button>
            <h1 className="text-2xl font-bold text-slate-900">
              {id && id !== 'create' ? 'Edit Service' : 'Create New Service'}
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              {id && id !== 'create' ? 'Update service details' : 'Add a new service'}
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => navigate('/admin/services')}
              className="px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition-all"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all disabled:opacity-50"
            >
              <FiSave className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save Service'}
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-slate-200">
          <div className="flex gap-1 overflow-x-auto">
            {[
              { id: 'basic', label: 'Basic Info' },
              { id: 'sections', label: 'Sections' },
              { id: 'sidebar', label: 'Sidebar' },
              { id: 'seo', label: 'SEO' },
              { id: 'flags', label: 'Flags & Metrics' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2.5 text-sm font-medium transition-all border-b-2 ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          {activeTab === 'basic' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Service Name *
                  </label>
                  <input
                    type="text"
                    value={service.name}
                    onChange={(e) => setService({ ...service, name: e.target.value })}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter service name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Category *
                  </label>
                  <input
                    type="text"
                    value={service.category}
                    onChange={(e) => setService({ ...service, category: e.target.value })}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., Statutory Compliance"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Short Description
                </label>
                <textarea
                  value={service.shortDescription}
                  onChange={(e) => setService({ ...service, shortDescription: e.target.value })}
                  rows={2}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Brief description (max 300 chars)"
                  maxLength={300}
                />
                <p className="text-xs text-slate-400 mt-1">{service.shortDescription?.length || 0}/300</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Long Description
                </label>
                <textarea
                  value={service.longDescription}
                  onChange={(e) => setService({ ...service, longDescription: e.target.value })}
                  rows={6}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Detailed description"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Thumbnail Image URL
                  </label>
                  <input
                    type="text"
                    value={service.thumbnailImage}
                    onChange={(e) => setService({ ...service, thumbnailImage: e.target.value })}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="https://..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Main Image URL
                  </label>
                  <input
                    type="text"
                    value={service.serviceImage}
                    onChange={(e) => setService({ ...service, serviceImage: e.target.value })}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="https://..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Side Image URL
                  </label>
                  <input
                    type="text"
                    value={service.sideImage}
                    onChange={(e) => setService({ ...service, sideImage: e.target.value })}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="https://..."
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Hero Title
                  </label>
                  <input
                    type="text"
                    value={service.hero?.title || ''}
                    onChange={(e) => setService({ 
                      ...service, 
                      hero: { ...service.hero, title: e.target.value } 
                    })}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Hero section title"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Hero Tagline
                  </label>
                  <input
                    type="text"
                    value={service.hero?.tagline || ''}
                    onChange={(e) => setService({ 
                      ...service, 
                      hero: { ...service.hero, tagline: e.target.value } 
                    })}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Hero tagline"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Hero Background Image URL
                </label>
                <input
                  type="text"
                  value={service.hero?.backgroundImage || ''}
                  onChange={(e) => setService({ 
                    ...service, 
                    hero: { ...service.hero, backgroundImage: e.target.value } 
                  })}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="https://..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Primary CTA Label
                  </label>
                  <input
                    type="text"
                    value={service.hero?.primaryCTA?.label || 'Get Started'}
                    onChange={(e) => setService({ 
                      ...service, 
                      hero: { ...service.hero, primaryCTA: { ...service.hero?.primaryCTA, label: e.target.value } } 
                    })}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Get Started"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Primary CTA URL
                  </label>
                  <input
                    type="text"
                    value={service.hero?.primaryCTA?.url || ''}
                    onChange={(e) => setService({ 
                      ...service, 
                      hero: { ...service.hero, primaryCTA: { ...service.hero?.primaryCTA, url: e.target.value } } 
                    })}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="/contact"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'sections' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-semibold text-slate-800">Page Sections</h3>
                  <p className="text-sm text-slate-500 mt-1">{service.sections.length} sections</p>
                </div>
                <button
                  onClick={addSection}
                  className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all text-sm"
                >
                  <FiPlus />
                  Add Section
                </button>
              </div>

              {service.sections.length === 0 ? (
                <div className="text-center py-12 text-slate-500">
                  <FiGrid className="w-12 h-12 mx-auto mb-4 text-slate-300" />
                  <p>No sections added yet</p>
                  <button
                    onClick={addSection}
                    className="mt-2 text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Add your first section
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {service.sections.map((section, index) => {
                    const SectionIcon = sectionTypes.find(t => t.value === section.type)?.icon || FiFileText;
                    const isExpanded = expandedSections[index] !== false;
                    
                    return (
                      <div key={section.id} className="border border-slate-200 rounded-xl overflow-hidden">
                        {/* Section Header */}
                        <div className={`flex items-center justify-between p-4 ${section.visible ? 'bg-slate-50' : 'bg-slate-100 opacity-60'}`}>
                          <div className="flex items-center gap-3 flex-1">
                            <button
                              onClick={() => toggleSectionExpand(index)}
                              className="p-1 text-slate-400 hover:text-slate-600"
                            >
                              {isExpanded ? <FiChevronUp className="w-4 h-4" /> : <FiChevronDown className="w-4 h-4" />}
                            </button>
                            <button
                              onClick={() => moveSection(index, -1)}
                              disabled={index === 0}
                              className="p-1 text-slate-400 hover:text-slate-600 disabled:opacity-30"
                            >
                              ↑
                            </button>
                            <button
                              onClick={() => moveSection(index, 1)}
                              disabled={index === service.sections.length - 1}
                              className="p-1 text-slate-400 hover:text-slate-600 disabled:opacity-30"
                            >
                              ↓
                            </button>
                            <SectionIcon className="w-5 h-5 text-slate-500" />
                            <input
                              type="text"
                              value={section.title}
                              onChange={(e) => updateSection(index, { title: e.target.value })}
                              className="font-medium text-slate-800 bg-transparent border-none focus:outline-none flex-1"
                              placeholder="Section Title"
                            />
                            <span className="text-xs text-slate-400 px-2 py-0.5 bg-slate-200 rounded-full">
                              {section.type}
                            </span>
                            {!section.visible && (
                              <span className="text-xs text-slate-400">(Hidden)</span>
                            )}
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => toggleSectionVisibility(index)}
                              className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg transition-all"
                              title={section.visible ? 'Hide' : 'Show'}
                            >
                              {section.visible ? <FiEye className="w-4 h-4" /> : <FiEyeOff className="w-4 h-4" />}
                            </button>
                            <button
                              onClick={() => deleteSection(index)}
                              className="p-1.5 text-red-400 hover:text-red-600 rounded-lg transition-all"
                            >
                              <FiTrash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        
                        {/* Section Content */}
                        {isExpanded && (
                          <div className="p-4 space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <label className="block text-xs font-medium text-slate-500 mb-1">Subtitle</label>
                                <input
                                  type="text"
                                  value={section.subtitle || ''}
                                  onChange={(e) => updateSection(index, { subtitle: e.target.value })}
                                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-sm"
                                  placeholder="Section subtitle"
                                />
                              </div>
                              <div>
                                <label className="block text-xs font-medium text-slate-500 mb-1">Type</label>
                                <select
                                  value={section.type}
                                  onChange={(e) => {
                                    const newType = e.target.value;
                                    const updates = { type: newType };
                                    // Initialize appropriate fields for the new type
                                    if (newType === 'table') {
                                      updates.tableData = { headers: ['Column 1', 'Column 2'], rows: [{ cells: ['', ''] }] };
                                    }
                                    if (newType === 'grid' || newType === 'list' || newType === 'timeline' || newType === 'testimonial' || newType === 'statistics') {
                                      updates.items = [];
                                    }
                                    if (newType === 'accordion') {
                                      updates.accordionItems = [];
                                    }
                                    if (newType === 'checklist') {
                                      updates.checklistItems = [];
                                    }
                                    updateSection(index, updates);
                                  }}
                                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-sm"
                                >
                                  {sectionTypes.map(type => (
                                    <option key={type.value} value={type.value}>{type.label}</option>
                                  ))}
                                </select>
                              </div>
                            </div>
                            
                            <div>
                              <label className="block text-xs font-medium text-slate-500 mb-1">Section ID</label>
                              <input
                                type="text"
                                value={section.id || ''}
                                onChange={(e) => updateSection(index, { id: e.target.value })}
                                className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-sm font-mono"
                                placeholder="unique-section-id"
                              />
                            </div>
                            
                            {renderSectionEditor(section, index)}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'sidebar' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-semibold text-slate-800">Sidebar Cards</h3>
                  <p className="text-sm text-slate-500 mt-1">{service.sidebarCards.length} cards</p>
                </div>
                <button
                  onClick={addSidebarCard}
                  className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all text-sm"
                >
                  <FiPlus />
                  Add Card
                </button>
              </div>

              {service.sidebarCards.length === 0 ? (
                <div className="text-center py-12 text-slate-500">
                  <p>No sidebar cards added yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {service.sidebarCards.map((card, index) => (
                    <div key={index} className="border border-slate-200 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-3">
                        <input
                          type="text"
                          value={card.title}
                          onChange={(e) => updateSidebarCard(index, { title: e.target.value })}
                          className="font-medium text-slate-800 bg-transparent border-none focus:outline-none flex-1"
                          placeholder="Card Title"
                        />
                        <button
                          onClick={() => deleteSidebarCard(index)}
                          className="p-1.5 text-red-400 hover:text-red-600 rounded-lg transition-all"
                        >
                          <FiTrash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-slate-500 mb-1">Type</label>
                          <select
                            value={card.type}
                            onChange={(e) => updateSidebarCard(index, { type: e.target.value })}
                            className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-sm"
                          >
                            <option value="cta-form">CTA Form</option>
                            <option value="document-checklist">Document Checklist</option>
                            <option value="callout">Callout</option>
                            <option value="links">Links</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-500 mb-1">Icon</label>
                          <input
                            type="text"
                            value={card.icon || ''}
                            onChange={(e) => updateSidebarCard(index, { icon: e.target.value })}
                            className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-sm"
                            placeholder="Icon name (e.g., FiHeadphones)"
                          />
                        </div>
                      </div>
                      <div className="mt-3">
                        <label className="block text-xs font-medium text-slate-500 mb-1">Description</label>
                        <textarea
                          value={card.description || ''}
                          onChange={(e) => updateSidebarCard(index, { description: e.target.value })}
                          rows={2}
                          className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-sm"
                          placeholder="Card description..."
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2 mt-3">
                        <div>
                          <label className="block text-xs font-medium text-slate-500 mb-1">Button Text</label>
                          <input
                            type="text"
                            value={card.buttonText || ''}
                            onChange={(e) => updateSidebarCard(index, { buttonText: e.target.value })}
                            className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-sm"
                            placeholder="Learn More"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-500 mb-1">Button Link</label>
                          <input
                            type="text"
                            value={card.buttonLink || ''}
                            onChange={(e) => updateSidebarCard(index, { buttonLink: e.target.value })}
                            className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-sm"
                            placeholder="/contact"
                          />
                        </div>
                      </div>
                      {card.type === 'document-checklist' && (
                        <div className="mt-3">
                          <label className="block text-xs font-medium text-slate-500 mb-1">Items</label>
                          <div className="space-y-2">
                            {(card.items || []).map((item, idx) => (
                              <div key={idx} className="flex items-center gap-2">
                                <input
                                  type="text"
                                  value={item}
                                  onChange={(e) => {
                                    const newItems = [...(card.items || [])];
                                    newItems[idx] = e.target.value;
                                    updateSidebarCard(index, { items: newItems });
                                  }}
                                  className="flex-1 px-2 py-1 border border-slate-200 rounded text-sm"
                                  placeholder="Item"
                                />
                                <button
                                  onClick={() => {
                                    const newItems = (card.items || []).filter((_, i) => i !== idx);
                                    updateSidebarCard(index, { items: newItems });
                                  }}
                                  className="text-red-500 text-xs"
                                >
                                  ×
                                </button>
                              </div>
                            ))}
                            <button
                              onClick={() => {
                                const newItems = [...(card.items || []), ''];
                                updateSidebarCard(index, { items: newItems });
                              }}
                              className="text-xs text-blue-600"
                            >
                              + Add Item
                            </button>
                          </div>
                        </div>
                      )}
                      {card.type === 'links' && (
                        <div className="mt-3">
                          <label className="block text-xs font-medium text-slate-500 mb-1">Links</label>
                          <div className="space-y-2">
                            {(card.items || []).map((item, idx) => (
                              <div key={idx} className="flex items-center gap-2">
                                <input
                                  type="text"
                                  value={item}
                                  onChange={(e) => {
                                    const newItems = [...(card.items || [])];
                                    newItems[idx] = e.target.value;
                                    updateSidebarCard(index, { items: newItems });
                                  }}
                                  className="flex-1 px-2 py-1 border border-slate-200 rounded text-sm"
                                  placeholder="Link text"
                                />
                                <button
                                  onClick={() => {
                                    const newItems = (card.items || []).filter((_, i) => i !== idx);
                                    updateSidebarCard(index, { items: newItems });
                                  }}
                                  className="text-red-500 text-xs"
                                >
                                  ×
                                </button>
                              </div>
                            ))}
                            <button
                              onClick={() => {
                                const newItems = [...(card.items || []), ''];
                                updateSidebarCard(index, { items: newItems });
                              }}
                              className="text-xs text-blue-600"
                            >
                              + Add Link
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'seo' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Meta Title</label>
                  <input
                    type="text"
                    value={service.seo?.metaTitle || ''}
                    onChange={(e) => setService({ 
                      ...service, 
                      seo: { ...service.seo, metaTitle: e.target.value } 
                    })}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Meta Title (max 70 chars)"
                    maxLength={70}
                  />
                  <p className="text-xs text-slate-400 mt-1">{service.seo?.metaTitle?.length || 0}/70</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Meta Description</label>
                  <textarea
                    value={service.seo?.metaDescription || ''}
                    onChange={(e) => setService({ 
                      ...service, 
                      seo: { ...service.seo, metaDescription: e.target.value } 
                    })}
                    rows={3}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Meta Description (max 160 chars)"
                    maxLength={160}
                  />
                  <p className="text-xs text-slate-400 mt-1">{service.seo?.metaDescription?.length || 0}/160</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Meta Keywords</label>
                  <input
                    type="text"
                    value={service.seo?.metaKeywords?.join(', ') || ''}
                    onChange={(e) => setService({ 
                      ...service, 
                      seo: { ...service.seo, metaKeywords: e.target.value.split(',').map(k => k.trim()) } 
                    })}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="keyword1, keyword2, keyword3"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Canonical URL</label>
                  <input
                    type="text"
                    value={service.seo?.canonicalUrl || ''}
                    onChange={(e) => setService({ 
                      ...service, 
                      seo: { ...service.seo, canonicalUrl: e.target.value } 
                    })}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="https://example.com/service-page"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">OG Image URL</label>
                  <input
                    type="text"
                    value={service.seo?.ogImage || ''}
                    onChange={(e) => setService({ 
                      ...service, 
                      seo: { ...service.seo, ogImage: e.target.value } 
                    })}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="https://..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Schema Markup</label>
                  <textarea
                    value={service.seo?.schemaMarkup || ''}
                    onChange={(e) => setService({ 
                      ...service, 
                      seo: { ...service.seo, schemaMarkup: e.target.value } 
                    })}
                    rows={4}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                    placeholder="JSON-LD schema markup"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'flags' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-slate-800 mb-4">Flags</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-all">
                    <input
                      type="checkbox"
                      checked={service.flags?.isPopular || false}
                      onChange={(e) => setService({ 
                        ...service, 
                        flags: { ...service.flags, isPopular: e.target.checked } 
                      })}
                      className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <div>
                      <p className="font-medium text-slate-800">Popular</p>
                      <p className="text-xs text-slate-500">Mark as popular service</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-all">
                    <input
                      type="checkbox"
                      checked={service.flags?.isActive !== false}
                      onChange={(e) => setService({ 
                        ...service, 
                        flags: { ...service.flags, isActive: e.target.checked } 
                      })}
                      className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <div>
                      <p className="font-medium text-slate-800">Active</p>
                      <p className="text-xs text-slate-500">Service is live and visible</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-all">
                    <input
                      type="checkbox"
                      checked={service.flags?.isFeatured || false}
                      onChange={(e) => setService({ 
                        ...service, 
                        flags: { ...service.flags, isFeatured: e.target.checked } 
                      })}
                      className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <div>
                      <p className="font-medium text-slate-800">Featured</p>
                      <p className="text-xs text-slate-500">Show on featured section</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-all">
                    <input
                      type="checkbox"
                      checked={service.flags?.isNew || false}
                      onChange={(e) => setService({ 
                        ...service, 
                        flags: { ...service.flags, isNew: e.target.checked } 
                      })}
                      className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <div>
                      <p className="font-medium text-slate-800">New</p>
                      <p className="text-xs text-slate-500">Mark as new service</p>
                    </div>
                  </label>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-800 mb-4">Metrics</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Rating (0-5)</label>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      max="5"
                      value={service.metrics?.rating || 5}
                      onChange={(e) => setService({ 
                        ...service, 
                        metrics: { ...service.metrics, rating: parseFloat(e.target.value) } 
                      })}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Reviews Count</label>
                    <input
                      type="number"
                      value={service.metrics?.reviewsCount || 0}
                      onChange={(e) => setService({ 
                        ...service, 
                        metrics: { ...service.metrics, reviewsCount: parseInt(e.target.value) } 
                      })}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Total Users Served</label>
                    <input
                      type="text"
                      value={service.metrics?.totalUsersServed || '0'}
                      onChange={(e) => setService({ 
                        ...service, 
                        metrics: { ...service.metrics, totalUsersServed: e.target.value } 
                      })}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., 10,000+"
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-800 mb-4">Benefits</h3>
                <div className="space-y-2">
                  {(service.benefits || []).map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={benefit}
                        onChange={(e) => {
                          const newBenefits = [...(service.benefits || [])];
                          newBenefits[idx] = e.target.value;
                          setService({ ...service, benefits: newBenefits });
                        }}
                        className="flex-1 px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Benefit description"
                      />
                      <button
                        onClick={() => {
                          const newBenefits = (service.benefits || []).filter((_, i) => i !== idx);
                          setService({ ...service, benefits: newBenefits });
                        }}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all"
                      >
                        <FiTrash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() => {
                      const newBenefits = [...(service.benefits || []), ''];
                      setService({ ...service, benefits: newBenefits });
                    }}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    + Add Benefit
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default ServiceEditor;