import React, { useState } from 'react';
import { Loader } from '../components/common/Loader';
import { useLanguage } from '../context/LanguageContext';
import { useFamily } from '../context/FamilyContext';
import { api } from '../services/api';
import {
  Users,
  Plus,
  User,
  Heart,
  Droplet,
  AlertTriangle,
  Edit2,
  Trash2,
  CheckCircle,
  FileText,
  X,
  Share2,
  Pill,
  CalendarCheck,
} from 'lucide-react';

export const FamilyPage = () => {
  const { language, t } = useLanguage();
  const { family, members, activeMember, setActiveMember, refreshFamily } = useFamily();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [inspectingMember, setInspectingMember] = useState(null);
  const [memberOverview, setMemberOverview] = useState(null);
  const [overviewLoading, setOverviewLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    relationship: 'Father',
    age: '',
    gender: 'male',
    bloodGroup: 'B+',
    allergies: '',
    chronicConditions: '',
    emergencyNotes: '',
  });

  const handleOpenModal = (member = null) => {
    setError('');
    if (member) {
      setEditingMember(member);
      setFormData({
        name: member.name || '',
        relationship: member.relationship || 'Father',
        age: member.age ? member.age.toString() : '',
        gender: member.gender || 'male',
        bloodGroup: member.bloodGroup || 'Unknown',
        allergies: (member.allergies || []).join(', '),
        chronicConditions: (member.chronicConditions || []).join(', '),
        emergencyNotes: member.emergencyNotes || '',
      });
    } else {
      setEditingMember(null);
      setFormData({
        name: '',
        relationship: 'Child',
        age: '',
        gender: 'female',
        bloodGroup: 'Unknown',
        allergies: '',
        chronicConditions: '',
        emergencyNotes: '',
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingMember(null);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.relationship) {
      setError(
        language === 'bn'
          ? 'সদস্যের নাম এবং সম্পর্ক উল্লেখ করা আবশ্যক।'
          : 'Member name and relationship are required.'
      );
      return;
    }

    const payload = {
      ...formData,
      age: formData.age ? Number(formData.age) : undefined,
      allergies: formData.allergies
        .split(',')
        .map((a) => a.trim())
        .filter(Boolean),
      chronicConditions: formData.chronicConditions
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean),
    };

    try {
      if (editingMember) {
        await api.family.updateMember(editingMember._id, payload);
      } else {
        await api.family.addMember(payload);
      }
      handleCloseModal();
      refreshFamily();
    } catch (err) {
      setError(err.message || 'Failed to save family member.');
    }
  };

  const handleDelete = async (id, isPrimary) => {
    if (isPrimary) {
      alert(language === 'bn' ? 'প্রধান ব্যবহারকারীর প্রোফাইল মুছে ফেলা যাবে না।' : 'Primary user profile cannot be removed.');
      return;
    }

    if (window.confirm(t('confirmDelete'))) {
      try {
        await api.family.deleteMember(id);
        refreshFamily();
      } catch (err) {
        alert(err.message);
      }
    }
  };

  const handleInspectOverview = async (member) => {
    setInspectingMember(member);
    setOverviewLoading(true);
    try {
      const res = await api.family.getMemberOverview(member._id);
      if (res.success) {
        setMemberOverview(res);
      }
    } catch (err) {
      console.warn('Failed to load member overview:', err);
    } finally {
      setOverviewLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Family Group Info */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-primary-800 uppercase tracking-wider">
              {family?.name || 'My Family Group'}
            </span>
            {family?.inviteCode && (
              <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[0.75rem] font-mono font-bold flex items-center gap-1">
                <Share2 className="w-3 h-3 text-slate-400" />
                {family.inviteCode}
              </span>
            )}
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            {t('navFamily')}
          </h1>
          <p className="text-xs text-slate-500">
            {language === 'bn'
              ? 'পরিবারের প্রতিটি সদস্যের স্বাস্থ্য রেকর্ড, এলার্জি, ক্রনিক অবস্থা ও প্রোফাইল সমন্বয়'
              : 'Centralized family member profiles, medical conditions, and caregiver switching'}
          </p>
        </div>

        <button
          onClick={() => handleOpenModal()}
          className="self-start md:self-auto px-4 py-2.5 rounded-xl bg-primary-800 text-white font-bold text-xs hover:bg-primary-900 shadow-sm flex items-center gap-1.5 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>{language === 'bn' ? 'নতুন সদস্য যুক্ত করুন' : 'Add Family Member'}</span>
        </button>
      </div>

      {/* Members Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {members.map((member) => {
          const isActive = activeMember?._id === member._id;

          return (
            <div
              key={member._id}
              className={`bg-white rounded-2xl border p-5 shadow-card transition-all flex flex-col justify-between ${
                isActive
                  ? 'border-primary-600 ring-2 ring-primary-500/10'
                  : 'border-slate-200/90 hover:border-slate-300'
              }`}
            >
              <div className="space-y-4">
                {/* Member Header */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary-700 to-cyanAccent-600 text-white font-bold text-base flex items-center justify-center shadow-xs">
                      {member.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                        <span>{member.name}</span>
                        {member.isPrimary && (
                          <span className="px-1.5 py-0.2 rounded text-[0.75rem] bg-primary-100 text-primary-800 font-bold">
                            Self
                          </span>
                        )}
                      </h3>
                      <span className="text-xs font-semibold text-primary-700">
                        {member.relationship}
                      </span>
                    </div>
                  </div>

                  {/* Active Caregiver Indicator / Switch Button */}
                  {isActive ? (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[0.75rem] font-bold flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" />
                      {language === 'bn' ? 'সক্রিয়' : 'Active'}
                    </span>
                  ) : (
                    <button
                      onClick={() => setActiveMember(member)}
                      className="px-2 py-0.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 text-[0.75rem] font-semibold"
                    >
                      {language === 'bn' ? 'বাছাই করুন' : 'Select'}
                    </button>
                  )}
                </div>

                {/* Vitals & Demographics */}
                <div className="grid grid-cols-3 gap-2 bg-slate-50/80 p-2.5 rounded-xl text-center text-xs border border-slate-100">
                  <div>
                    <span className="text-[0.75rem] text-slate-400 block">{language === 'bn' ? 'বয়স' : 'Age'}</span>
                    <span className="font-bold text-slate-800">{member.age || '—'}</span>
                  </div>
                  <div>
                    <span className="text-[0.75rem] text-slate-400 block">{language === 'bn' ? 'রক্তের গ্রুপ' : 'Blood'}</span>
                    <span className="font-bold text-red-600">{member.bloodGroup || 'Unknown'}</span>
                  </div>
                  <div>
                    <span className="text-[0.75rem] text-slate-400 block">{language === 'bn' ? 'লিঙ্গ' : 'Gender'}</span>
                    <span className="font-medium text-slate-700 capitalize">{member.gender || '—'}</span>
                  </div>
                </div>

                {/* Chronic Conditions */}
                {member.chronicConditions && member.chronicConditions.length > 0 && (
                  <div className="space-y-1">
                    <span className="text-[0.75rem] font-bold text-slate-400 uppercase tracking-wider block">
                      {language === 'bn' ? 'দীর্ঘস্থায়ী রোগ (Chronic)' : 'Chronic Conditions'}
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {member.chronicConditions.map((cond, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200 text-[0.75rem] font-semibold"
                        >
                          {cond}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Allergies */}
                {member.allergies && member.allergies.length > 0 && (
                  <div className="space-y-1">
                    <span className="text-[0.75rem] font-bold text-slate-400 uppercase tracking-wider block">
                      {language === 'bn' ? 'অ্যালার্জি (Allergies)' : 'Allergies'}
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {member.allergies.map((allergy, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded-md bg-rose-50 text-rose-800 border border-rose-200 text-[0.75rem] font-semibold"
                        >
                          {allergy}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Emergency Notes */}
                {member.emergencyNotes && (
                  <p className="text-xs text-slate-500 bg-slate-50 p-2 rounded-lg leading-relaxed border border-slate-100">
                    <span className="font-semibold text-slate-700">Note: </span>
                    {member.emergencyNotes}
                  </p>
                )}
              </div>

              {/* Bottom Actions */}
              <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => handleInspectOverview(member)}
                  className="text-xs font-bold text-primary-800 hover:underline flex items-center gap-1"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{language === 'bn' ? 'স্বাস্থ্য রেকর্ড দেখুন' : 'View Records'}</span>
                </button>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleOpenModal(member)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-primary-800 hover:bg-slate-100"
                    title={t('edit')}
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  {!member.isPrimary && (
                    <button
                      onClick={() => handleDelete(member._id, member.isPrimary)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50"
                      title={t('delete')}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Member Full Health Overview Modal */}
      {inspectingMember && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-4 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary-800" />
                <h3 className="text-base font-bold text-slate-900">
                  {inspectingMember.name} — {language === 'bn' ? 'স্বাস্থ্য সারসংক্ষেপ' : 'Health Summary'}
                </h3>
              </div>
              <button
                onClick={() => setInspectingMember(null)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {overviewLoading ? (
              <Loader className="py-8" />
            ) : memberOverview ? (
              <div className="space-y-4 text-xs">
                {/* Active Medicines */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-slate-900 font-bold">
                    <Pill className="w-4 h-4 text-primary-800" />
                    <span>{language === 'bn' ? 'চলমান ওষুধসমূহ' : 'Active Prescriptions'} ({memberOverview.medicines?.length || 0})</span>
                  </div>
                  {memberOverview.medicines?.length === 0 ? (
                    <p className="text-slate-400 italic py-1">{t('noMedicines')}</p>
                  ) : (
                    <div className="space-y-1.5">
                      {memberOverview.medicines.map((m) => (
                        <div key={m._id} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                          <div>
                            <span className="font-bold text-slate-800">{m.name}</span>
                            <span className="text-xs text-slate-500 block">{m.dosage} • {m.frequency}</span>
                          </div>
                          <span className="text-[0.75rem] font-bold px-2 py-0.5 rounded bg-cyanAccent-50 text-cyanAccent-800 border border-cyanAccent-200">
                            {(m.reminderTimes || []).join(', ')}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Scheduled Appointments */}
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-2 text-slate-900 font-bold">
                    <CalendarCheck className="w-4 h-4 text-sky-800" />
                    <span>{language === 'bn' ? 'ডাক্তার অ্যাপয়েন্টমেন্ট' : 'Appointments'} ({memberOverview.appointments?.length || 0})</span>
                  </div>
                  {memberOverview.appointments?.length === 0 ? (
                    <p className="text-slate-400 italic py-1">{t('noAppointments')}</p>
                  ) : (
                    <div className="space-y-1.5">
                      {memberOverview.appointments.map((a) => (
                        <div key={a._id} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                          <div>
                            <span className="font-bold text-slate-800">{a.doctorName} ({a.specialization})</span>
                            <span className="text-xs text-slate-500 block">{a.hospitalOrClinic}</span>
                          </div>
                          <span className="text-[0.75rem] font-bold px-2 py-0.5 rounded bg-sky-50 text-sky-800">
                            {new Date(a.appointmentDate).toLocaleDateString()} at {a.appointmentTime}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      )}

      {/* Add / Edit Member Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 space-y-4 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">
                {editingMember
                  ? language === 'bn'
                    ? 'সদস্যের তথ্য সম্পাদনা'
                    : 'Edit Family Member'
                  : language === 'bn'
                  ? 'নতুন পারিবারিক সদস্য'
                  : 'Add Family Member'}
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
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 block">
                    {language === 'bn' ? 'সদস্যের নাম *' : 'Full Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rafiqul Islam"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 block">
                    {language === 'bn' ? 'সম্পর্ক (Relationship) *' : 'Relationship *'}
                  </label>
                  <select
                    value={formData.relationship}
                    onChange={(e) => setFormData({ ...formData, relationship: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  >
                    <option value="Self">Self (নিজে)</option>
                    <option value="Father">Father (বাবা)</option>
                    <option value="Mother">Mother (মা)</option>
                    <option value="Spouse">Spouse (স্বামী / স্ত্রী)</option>
                    <option value="Child">Child (সন্তান)</option>
                    <option value="Brother">Brother (ভাই)</option>
                    <option value="Sister">Sister (বোন)</option>
                    <option value="Grandparent">Grandparent (দাদা/দাদী/নানা/নানী)</option>
                    <option value="Other">Other (অন্যান্য)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 block">
                    {language === 'bn' ? 'বয়স' : 'Age'}
                  </label>
                  <input
                    type="number"
                    placeholder="62"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 block">
                    {language === 'bn' ? 'লিঙ্গ' : 'Gender'}
                  </label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  >
                    <option value="male">Male (পুরুষ)</option>
                    <option value="female">Female (নারী)</option>
                    <option value="other">Other (অন্যান্য)</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 block">
                    {language === 'bn' ? 'রক্তের গ্রুপ' : 'Blood Group'}
                  </label>
                  <select
                    value={formData.bloodGroup}
                    onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  >
                    <option value="Unknown">Unknown</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 block">
                  {language === 'bn' ? 'দীর্ঘস্থায়ী স্বাস্থ্য সমস্যা (কমা দিয়ে লিখুন)' : 'Chronic Conditions (comma separated)'}
                </label>
                <input
                  type="text"
                  placeholder="e.g. Type 2 Diabetes, Hypertension"
                  value={formData.chronicConditions}
                  onChange={(e) => setFormData({ ...formData, chronicConditions: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 block">
                  {language === 'bn' ? 'অ্যালার্জি (কমা দিয়ে লিখুন)' : 'Known Allergies (comma separated)'}
                </label>
                <input
                  type="text"
                  placeholder="e.g. Penicillin, Dust, Prawns"
                  value={formData.allergies}
                  onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 block">
                  {language === 'bn' ? 'জরুরি চিকিৎসা নোট' : 'Emergency Clinical Notes'}
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Requires daily morning blood sugar check. Keeps insulin in fridge."
                  value={formData.emergencyNotes}
                  onChange={(e) => setFormData({ ...formData, emergencyNotes: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                />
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
                  className="px-4 py-2 text-xs font-bold bg-primary-800 text-white rounded-xl hover:bg-primary-900 shadow-sm"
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

