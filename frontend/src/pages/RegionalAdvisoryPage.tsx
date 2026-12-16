import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Calendar,
  AlertTriangle,
  Building,
  Filter,
  CheckCircle2
} from 'lucide-react';
import { api } from '../services/api';
import { RegionalAdvisory } from '../types';
import { useLanguage } from '../context/LanguageContext';

export const RegionalAdvisoryPage: React.FC = () => {
  const { t, translateCropName, translateStateName } = useLanguage();
  const [advisories, setAdvisories] = useState<RegionalAdvisory[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedState, setSelectedState] = useState<string>('');
  const [selectedSeason, setSelectedSeason] = useState<string>('');

  useEffect(() => {
    loadAdvisories();
  }, [selectedState, selectedSeason]);

  const loadAdvisories = async () => {
    setLoading(true);
    try {
      const params: Record<string, string> = {};
      if (selectedState) params.state = selectedState;
      if (selectedSeason) params.season = selectedSeason;
      const data = await api.getRegionalAdvisories(params);
      setAdvisories(data);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  const getSeasonLabel = (season: string) => {
    const s = season.toLowerCase();
    if (s.includes('kharif')) return t('season_kharif');
    if (s.includes('rabi')) return t('season_rabi');
    if (s.includes('zaid')) return t('season_zaid');
    return season;
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Title */}
      <div className="mb-8 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold mb-3">
          <MapPin className="w-4 h-4 text-amber-700" />
          <span>{t('regional_badge')}</span>
        </div>
        <h1 className="text-3xl font-extrabold text-emerald-950 mb-2">
          {t('regional_title')}
        </h1>
        <p className="text-xs sm:text-sm text-gray-600">
          {t('regional_desc')}
        </p>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-gray-700">
          <Filter className="w-4 h-4 text-emerald-600" />
          <span>{t('filter_zone_season')}</span>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="w-full sm:w-48 text-xs px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
          >
            <option value="">{t('filter_state_all')}</option>
            <option value="Karnataka">{translateStateName('Karnataka')}</option>
            <option value="Maharashtra">{translateStateName('Maharashtra')}</option>
            <option value="Punjab">{translateStateName('Punjab')}</option>
            <option value="Uttar Pradesh">{translateStateName('Uttar Pradesh')}</option>
            <option value="Andhra Pradesh">{translateStateName('Andhra Pradesh')}</option>
            <option value="Tamil Nadu">{translateStateName('Tamil Nadu')}</option>
            <option value="Gujarat">{translateStateName('Gujarat')}</option>
          </select>

          <select
            value={selectedSeason}
            onChange={(e) => setSelectedSeason(e.target.value)}
            className="w-full sm:w-48 text-xs px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
          >
            <option value="">{t('filter_season_all')}</option>
            <option value="Kharif">{t('season_kharif')}</option>
            <option value="Rabi">{t('season_rabi')}</option>
            <option value="Zaid">{t('season_zaid')}</option>
          </select>
        </div>
      </div>

      {/* Advisories Grid */}
      {loading ? (
        <div className="py-20 text-center">
          <div className="w-8 h-8 border-3 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-xs text-gray-500">{t('loading')}</p>
        </div>
      ) : advisories.length === 0 ? (
        <div className="bg-white p-12 text-center rounded-2xl border border-gray-200">
          <MapPin className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h3 className="text-sm font-bold text-gray-700 mb-1">{t('no_advisories_found')}</h3>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {advisories.map((adv) => (
            <div
              key={adv.id}
              className="bg-white rounded-2xl border border-gray-200 p-6 shadow-xs flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between text-xs mb-3">
                  <span className="font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-emerald-600" />
                    <span>{adv.district}, {translateStateName(adv.state)}</span>
                  </span>
                  <span className="font-semibold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-amber-600" />
                    <span>{getSeasonLabel(adv.season)}</span>
                  </span>
                </div>

                <h3 className="text-lg font-extrabold text-gray-900 mb-2">
                  {t('field_crop_name')} {translateCropName(adv.crop)}
                </h3>

                {/* Recommendations */}
                <div className="space-y-3 text-xs text-gray-700 mb-4">
                  <div>
                    <h4 className="font-bold text-emerald-950 uppercase tracking-wider mb-1 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{t('label_crops_varieties')}:</span>
                    </h4>
                    <p className="leading-relaxed bg-emerald-50/40 p-3 rounded-xl border border-emerald-100">
                      {adv.recommendation}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-bold text-rose-950 uppercase tracking-wider mb-1 flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                      <span>{t('label_pest_management')}:</span>
                    </h4>
                    <p className="leading-relaxed bg-rose-50/40 p-2.5 rounded-xl border border-rose-100 text-rose-900">
                      {adv.pest_risks}
                    </p>
                  </div>
                </div>
              </div>

              {/* Govt Resources / KVK */}
              {adv.govt_resources && (
                <div className="pt-3 border-t border-gray-100 text-[11px] text-gray-600 flex items-center gap-2">
                  <Building className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span><strong>{t('label_nearest_kvk')}:</strong> {adv.govt_resources}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
