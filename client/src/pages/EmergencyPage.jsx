import React, { useState, useEffect } from 'react';
import { Loader } from '../components/common/Loader';
import { useLanguage } from '../context/LanguageContext';
import { api } from '../services/api';
import {
  ShieldAlert,
  PhoneCall,
  Plus,
  Edit2,
  Trash2,
  AlertTriangle,
  Building2,
  MapPin,
  Star,
  CheckCircle2,
  X,
  HeartHandshake,
} from 'lucide-react';

export const EmergencyPage = () => {
  const { language, t } = useLanguage();

  const [nationalServices, setNationalServices] = useState([]);
  const [personalContacts, setPersonalContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    relationship: 'Family Doctor',
    phoneNumber: '',
    alternatePhone: '',
    hospitalOrService: '',
    address: '',
    isPriority: true,
  });

  const loadContacts = async () => {
    try {
      setLoading(true);
      const res = await api.emergency.getContacts();
      if (res.success) {
        setNationalServices(res.nationalServices || []);
        setPersonalContacts(res.personalContacts || []);
      }
    } catch (err) {
      console.warn('Failed to load emergency contacts:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadContacts();
  }, []);

  const handleOpenModal = (contact = null) => {
    setError('');
    if (contact) {
      setEditingContact(contact);
      setFormData({
        name: contact.name || '',
        relationship: contact.relationship || '',
        phoneNumber: contact.phoneNumber || '',
        alternatePhone: contact.alternatePhone || '',
        hospitalOrService: contact.hospitalOrService || '',
        address: contact.address || '',
        isPriority: contact.isPriority ?? true,
      });
    } else {
      setEditingContact(null);
      setFormData({
        name: '',
        relationship: 'Family Doctor',
        phoneNumber: '',
        alternatePhone: '',
        hospitalOrService: '',
        address: '',
        isPriority: true,
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingContact(null);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.relationship || !formData.phoneNumber) {
      setError(
        language === 'bn'
          ? 'নাম, সম্পর্ক এবং মোবাইল নম্বর আবশ্যক।'
          : 'Name, relationship, and phone number are required.'
      );
      return;
    }

    try {
      if (editingContact) {
        await api.emergency.updateContact(editingContact._id, formData);
      } else {
        await api.emergency.addContact(formData);
      }
      handleCloseModal();
      loadContacts();
    } catch (err) {
      setError(err.message || 'Failed to save emergency contact.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm(t('confirmDelete'))) {
      try {
        await api.emergency.deleteContact(id);
        loadContacts();
      } catch (err) {
        alert(err.message);
      }
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-red-600" />
            <span>{t('navEmergency')}</span>
          </h1>
          <p className="text-xs text-slate-500">
            {language === 'bn'
              ? 'বাংলাদেশের জাতীয় জরুরি সেবা হটলাইন ও ব্যক্তিগত জরুরি যোগাযোগ তালিকা'
              : 'Official Bangladesh emergency services and private SOS family contacts'}
          </p>
        </div>

        <button
          onClick={() => handleOpenModal()}
          className="self-start sm:self-auto px-4 py-2.5 rounded-xl bg-red-600 text-white font-bold text-xs hover:bg-red-700 shadow-sm flex items-center gap-1.5 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>{language === 'bn' ? 'ব্যক্তিগত জরুরি যোগাযোগ যোগ' : 'Add Personal SOS Contact'}</span>
        </button>
      </div>

      {/* Bangladesh National Helplines Section */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Building2 className="w-4 h-4 text-primary-800" />
          <h2 className="text-sm font-bold text-slate-900">
            {language === 'bn' ? 'জাতীয় জরুরি হটলাইন (টোল-ফ্রি ২৪/৭)' : 'National Emergency Hotlines (24/7 Toll-Free)'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {nationalServices.map((service) => (
            <div
              key={service._id}
              className="bg-white rounded-2xl border border-red-200/80 p-5 shadow-card space-y-3 hover:border-red-300 transition-all flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded-md bg-red-100 text-red-800 text-[0.75rem] font-bold">
                    Official
                  </span>
                  <PhoneCall className="w-4 h-4 text-red-600" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">{service.name}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{service.hospitalOrService}</p>
                <span className="text-[0.75rem] text-slate-400 block">{service.address}</span>
              </div>

              <a
                href={`tel:${service.phoneNumber}`}
                className="w-full py-2 px-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>{service.phoneNumber} ডায়াল করুন</span>
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Personal SOS Contacts Section */}
      <div className="space-y-3 pt-4 border-t border-slate-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HeartHandshake className="w-4 h-4 text-primary-800" />
            <h2 className="text-sm font-bold text-slate-900">
              {language === 'bn' ? 'পারিবারিক ব্যক্তিগত জরুরি কন্টাক্টস' : 'Personal Family Emergency Contacts'}
            </h2>
          </div>
        </div>

        {loading ? (
          <Loader className="py-8" />
        ) : personalContacts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200/90 p-8 text-center space-y-3">
            <ShieldAlert className="w-8 h-8 text-slate-300 mx-auto" />
            <p className="text-xs text-slate-500">
              {language === 'bn'
                ? 'কোনো ব্যক্তিগত জরুরি কন্টাক্ট যুক্ত করা হয়নি।'
                : 'No personal emergency contacts added yet.'}
            </p>
            <button
              onClick={() => handleOpenModal()}
              className="px-4 py-2 rounded-xl bg-red-600 text-white font-bold text-xs"
            >
              {language === 'bn' ? '+ ব্যক্তিগত নম্বর যোগ করুন' : '+ Add Personal Contact'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {personalContacts.map((contact) => (
              <div
                key={contact._id}
                className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-card space-y-3 hover:border-primary-200 transition-all flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{contact.name}</h3>
                      <span className="text-xs font-semibold text-primary-700">
                        {contact.relationship}
                      </span>
                    </div>
                    {contact.isPriority && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[0.75rem] font-bold border border-amber-200 flex items-center gap-1">
                        <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                        Priority
                      </span>
                    )}
                  </div>

                  <div className="text-xs text-slate-600 space-y-1 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    <p className="font-bold text-slate-800">{contact.phoneNumber}</p>
                    {contact.hospitalOrService && (
                      <p className="text-xs text-slate-500">{contact.hospitalOrService}</p>
                    )}
                    {contact.address && (
                      <p className="text-[0.75rem] text-slate-400">{contact.address}</p>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <a
                    href={`tel:${contact.phoneNumber}`}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 flex items-center gap-1 shadow-2xs"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>কল করুন</span>
                  </a>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleOpenModal(contact)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-primary-800 hover:bg-slate-100"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(contact._id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Regulatory Boundary Notice */}
      <div className="bg-slate-100/80 border border-slate-200 rounded-2xl p-4 text-xs text-slate-500 leading-relaxed space-y-1">
        <span className="font-bold text-slate-700 block">
          {language === 'bn' ? 'দায়মুক্তি ও জরুরি সেবা নীতিমালা' : 'Emergency Platform Disclaimer'}
        </span>
        <p>
          {language === 'bn'
            ? 'শুস্থসাথী এআই কোনো সরাসরি অ্যাম্বুলেন্স বা জরুরি উদ্ধারকারী সার্ভিস পরিচালনা করে না। এটি পরিবারের জরুরি নম্বর ও জাতীয় হটলাইনের দ্রুত যোগাযোগ সহায়ক প্ল্যাটফর্ম হিসেবে কাজ করে।'
            : 'ShusthoShathi AI does not dispatch ambulances or provide direct emergency rescue services. It provides rapid calling access to official Bangladesh government helplines and family contacts.'}
        </p>
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">
                {editingContact
                  ? language === 'bn'
                    ? 'জরুরি কন্টাক্ট সম্পাদনা'
                    : 'Edit Contact'
                  : language === 'bn'
                  ? 'নতুন ব্যক্তিগত জরুরি কন্টাক্ট'
                  : 'Add Personal Emergency Contact'}
              </h3>
              <button
                onClick={handleCloseModal}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs">
                {error}
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 block">
                  {language === 'bn' ? 'ব্যক্তি বা প্রতিষ্ঠানের নাম *' : 'Contact Name *'}
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dr. Samina Khan (Family Doctor)"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 block">
                    {language === 'bn' ? 'সম্পর্ক *' : 'Relationship *'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Family Doctor, Neighbor, Brother"
                    value={formData.relationship}
                    onChange={(e) => setFormData({ ...formData, relationship: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 block">
                    {language === 'bn' ? 'ফোন নম্বর *' : 'Phone Number *'}
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+8801XXXXXXXXX"
                    value={formData.phoneNumber}
                    onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 block">
                  {language === 'bn' ? 'হাসপাতাল বা সেবা প্রতিষ্ঠান' : 'Hospital or Affiliation'}
                </label>
                <input
                  type="text"
                  placeholder="e.g. Al-Manar Hospital or Red Crescent Ambulance"
                  value={formData.hospitalOrService}
                  onChange={(e) => setFormData({ ...formData, hospitalOrService: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 block">
                  {language === 'bn' ? 'ঠিকানা' : 'Address / Area'}
                </label>
                <input
                  type="text"
                  placeholder="e.g. Lalmatia, Block-D, Dhaka"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="isPriority"
                  checked={formData.isPriority}
                  onChange={(e) => setFormData({ ...formData, isPriority: e.target.checked })}
                  className="w-4 h-4 text-primary-600 rounded"
                />
                <label htmlFor="isPriority" className="text-xs font-medium text-slate-700">
                  {language === 'bn' ? 'অগ্রাধিকার হিসেবে চিহ্নিত করুন (Priority Contact)' : 'Mark as Priority SOS Contact'}
                </label>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  {t('cancel')}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-red-600 text-white rounded-xl hover:bg-red-700 shadow-sm"
                >
                  {t('save')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

