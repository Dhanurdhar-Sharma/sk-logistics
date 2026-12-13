import React, { useEffect, useState } from 'react';
import {
  Send,
  Phone,
  MessageCircle,
  AlertCircle,
  CheckCircle2,
  Mail,
} from 'lucide-react';
import { COMPANY } from '@/data/company';
import { VEHICLES } from '@/data/vehicles';
import { buildWhatsAppUrl } from '@/utils/whatsapp';
import { getSupabaseClient, getSupabaseConfig } from '@/utils/supabase';

interface EnquiryFormProps {
  defaultVehicle?: string;
  defaultPickup?: string;
  defaultDelivery?: string;
  sourcePage?: string;
  compact?: boolean;
  title?: string;
  subtitle?: string;
}

interface FormValues {
  customerName: string;
  mobile: string;
  email: string;
  pickupLocation: string;
  deliveryLocation: string;
  vehiclePreference: string;
  cargoType: string;
  cargoWeight: string;
  requirements: string;
}

const INDIAN_MOBILE_REGEX = /^(?:\+?91[\s-]?)?[6-9]\d{9}$/;

export const EnquiryForm: React.FC<EnquiryFormProps> = ({
  defaultVehicle = '',
  defaultPickup = '',
  defaultDelivery = '',
  sourcePage = 'Website Enquiry Form',
  compact = false,
  title = 'Request a Transportation Quote',
  subtitle = 'Share your route and cargo requirements to receive a vehicle recommendation and quotation.',
}) => {
  const [values, setValues] = useState<FormValues>({
    customerName: '',
    mobile: '',
    email: '',
    pickupLocation: defaultPickup,
    deliveryLocation: defaultDelivery,
    vehiclePreference: defaultVehicle,
    cargoType: '',
    cargoWeight: '',
    requirements: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [submitState, setSubmitState] = useState<
    | { status: 'idle' }
    | { status: 'submitting' }
    | { status: 'success'; message: string }
    | { status: 'unconfigured'; message: string }
    | { status: 'error'; message: string }
  >({ status: 'idle' });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const pickup = params.get('pickup');
    const dest = params.get('destination');
    const vehicle = params.get('vehicle');
    const category = params.get('category');

    if (pickup || dest || vehicle || category) {
      setValues((prev) => ({
        ...prev,
        ...(pickup && !prev.pickupLocation ? { pickupLocation: pickup } : {}),
        ...(dest && !prev.deliveryLocation ? { deliveryLocation: dest } : {}),
        ...(vehicle && !prev.vehiclePreference ? { vehiclePreference: vehicle } : {}),
        ...(category && !prev.requirements ? { requirements: `Category interest: ${category}` } : {}),
      }));
    }
  }, []);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormValues, string>> = {};
    if (!values.customerName.trim() || values.customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your full name or company contact name.';
    }
    const cleanMobile = values.mobile.replace(/[\s()-]/g, '');
    if (!INDIAN_MOBILE_REGEX.test(cleanMobile)) {
      nextErrors.mobile = 'Enter a valid 10-digit Indian mobile number (starting with 6–9).';
    }
    if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address or leave blank.';
    }
    if (!values.pickupLocation.trim()) {
      nextErrors.pickupLocation = 'Pickup city or industrial area is required.';
    }
    if (!values.deliveryLocation.trim()) {
      nextErrors.deliveryLocation = 'Delivery city or destination is required.';
    }
    if (!values.cargoType.trim()) {
      nextErrors.cargoType = 'Please specify cargo type (e.g., Cartons, Machinery, Steel).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const whatsappDirectUrl = buildWhatsAppUrl({
    vehicleName: values.vehiclePreference || defaultVehicle || undefined,
    pickupCity: values.pickupLocation || undefined,
    deliveryCity: values.deliveryLocation || undefined,
    cargoType: values.cargoType || undefined,
    cargoWeight: values.cargoWeight || undefined,
    customerName: values.customerName || undefined,
    customerMobile: values.mobile || undefined,
    notes: values.requirements || undefined,
    sourcePage,
  });

  const mailtoSubject = encodeURIComponent(
    `Transport Quote Request: ${values.pickupLocation || 'Origin'} to ${values.deliveryLocation || 'Destination'}`
  );
  const mailtoBody = encodeURIComponent(
    [
      `Name: ${values.customerName}`,
      `Mobile: ${values.mobile}`,
      `Email: ${values.email || 'Not provided'}`,
      `Pickup Location: ${values.pickupLocation}`,
      `Delivery Location: ${values.deliveryLocation}`,
      `Vehicle Preference: ${values.vehiclePreference || 'Recommend suitable vehicle'}`,
      `Cargo Type: ${values.cargoType}`,
      `Approximate Weight: ${values.cargoWeight || 'Not specified'}`,
      `Additional Requirements: ${values.requirements || 'None'}`,
      `Source: ${sourcePage}`,
    ].join('\n')
  );

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const supabase = getSupabaseClient();
    const hasFormEndpoint = COMPANY.forms.provider !== 'unconfigured' && Boolean(COMPANY.forms.endpoint);

    // Never simulate fake success if neither Supabase nor an external form service is configured
    if (!supabase && !hasFormEndpoint) {
      setSubmitState({
        status: 'unconfigured',
        message:
          'Online submission backend (Supabase or Formspree/Web3Forms) is not yet connected in src/data/company.ts. Please send these pre-filled details instantly via WhatsApp or Email below.',
      });
      return;
    }

    setSubmitState({ status: 'submitting' });

    try {
      let storedInSupabase = false;

      if (supabase) {
        const { tableName } = getSupabaseConfig();
        const { error } = await supabase.from(tableName).insert([
          {
            customer_name: values.customerName.trim(),
            mobile: values.mobile.trim(),
            email: values.email.trim() || null,
            pickup_location: values.pickupLocation.trim(),
            delivery_location: values.deliveryLocation.trim(),
            vehicle_preference: values.vehiclePreference || null,
            cargo_type: values.cargoType.trim(),
            cargo_weight: values.cargoWeight.trim() || null,
            requirements: values.requirements.trim() || null,
            source_page: sourcePage,
            status: 'new',
          },
        ]);
        if (error) {
          throw error;
        }
        storedInSupabase = true;
      }

      if (hasFormEndpoint) {
        const payload: Record<string, string> = {
          name: values.customerName.trim(),
          mobile: values.mobile.trim(),
          email: values.email.trim() || 'Not provided',
          pickupLocation: values.pickupLocation.trim(),
          deliveryLocation: values.deliveryLocation.trim(),
          vehiclePreference: values.vehiclePreference || 'Not specified',
          cargoType: values.cargoType.trim(),
          cargoWeight: values.cargoWeight.trim() || 'Not specified',
          requirements: values.requirements.trim() || 'None',
          sourcePage,
        };

        if (COMPANY.forms.provider === 'web3forms' && COMPANY.forms.web3formsAccessKey) {
          payload.access_key = COMPANY.forms.web3formsAccessKey;
          payload.subject = `New Fleet Enquiry from ${values.customerName.trim()}`;
        }

        const response = await fetch(COMPANY.forms.endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok && !storedInSupabase) {
          throw new Error(`Submission returned status ${response.status}`);
        }
      }

      setSubmitState({
        status: 'success',
        message:
          'Your transportation enquiry has been saved and routed to our dispatch team. You can also connect immediately on WhatsApp for urgent vehicle placement.',
      });
      setValues({
        customerName: '',
        mobile: '',
        email: '',
        pickupLocation: '',
        deliveryLocation: '',
        vehiclePreference: defaultVehicle,
        cargoType: '',
        cargoWeight: '',
        requirements: '',
      });
    } catch {
      setSubmitState({
        status: 'error',
        message:
          'We could not save your enquiry right now. Please use the pre-filled WhatsApp or Call buttons below to send your enquiry directly.',
      });
    }
  };

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-5 sm:p-6">
      <div className="mb-5">
        <h2 className="text-xl font-bold text-[#10243A]">{title}</h2>
        <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className={`grid grid-cols-1 ${compact ? 'gap-3.5' : 'sm:grid-cols-2 gap-4'}`}>
          <div>
            <label htmlFor={`name-${sourcePage}`} className="block text-xs font-semibold text-[#10243A] mb-1.5">
              Customer / Contact Name <span className="text-red-600">*</span>
            </label>
            <input
              id={`name-${sourcePage}`}
              type="text"
              required
              value={values.customerName}
              onChange={(e) => updateField('customerName', e.target.value)}
              placeholder="e.g., Rajesh Kulkarni / ABC Industries"
              aria-invalid={Boolean(errors.customerName)}
              className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#202B36] bg-white placeholder:text-slate-400 ${
                errors.customerName ? 'border-red-500' : 'border-slate-300 focus:border-[#10243A]'
              }`}
            />
            {errors.customerName && <p className="mt-1 text-xs text-red-600">{errors.customerName}</p>}
          </div>

          <div>
            <label htmlFor={`mobile-${sourcePage}`} className="block text-xs font-semibold text-[#10243A] mb-1.5">
              Indian Mobile Number <span className="text-red-600">*</span>
            </label>
            <input
              id={`mobile-${sourcePage}`}
              type="tel"
              inputMode="tel"
              required
              value={values.mobile}
              onChange={(e) => updateField('mobile', e.target.value)}
              placeholder="e.g., 98201 12345"
              aria-invalid={Boolean(errors.mobile)}
              className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#202B36] bg-white placeholder:text-slate-400 ${
                errors.mobile ? 'border-red-500' : 'border-slate-300 focus:border-[#10243A]'
              }`}
            />
            {errors.mobile && <p className="mt-1 text-xs text-red-600">{errors.mobile}</p>}
          </div>

          <div>
            <label htmlFor={`email-${sourcePage}`} className="block text-xs font-semibold text-[#10243A] mb-1.5">
              Email Address <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <input
              id={`email-${sourcePage}`}
              type="email"
              value={values.email}
              onChange={(e) => updateField('email', e.target.value)}
              placeholder="dispatch@yourcompany.in"
              aria-invalid={Boolean(errors.email)}
              className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#202B36] bg-white placeholder:text-slate-400 ${
                errors.email ? 'border-red-500' : 'border-slate-300 focus:border-[#10243A]'
              }`}
            />
            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor={`vehicle-${sourcePage}`} className="block text-xs font-semibold text-[#10243A] mb-1.5">
              Vehicle Preference
            </label>
            <select
              id={`vehicle-${sourcePage}`}
              value={values.vehiclePreference}
              onChange={(e) => updateField('vehiclePreference', e.target.value)}
              className="w-full rounded-lg border border-slate-300 focus:border-[#10243A] px-3.5 py-2.5 text-sm text-[#202B36] bg-white"
            >
              <option value="">Recommend best vehicle for my cargo</option>
              {VEHICLES.map((v) => (
                <option key={v.id} value={v.name}>
                  {v.name} ({v.payloadCapacity.display})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={`pickup-${sourcePage}`} className="block text-xs font-semibold text-[#10243A] mb-1.5">
              Pickup Location <span className="text-red-600">*</span>
            </label>
            <input
              id={`pickup-${sourcePage}`}
              type="text"
              required
              value={values.pickupLocation}
              onChange={(e) => updateField('pickupLocation', e.target.value)}
              placeholder="City / Industrial Area (e.g., Bhiwandi, Mumbai)"
              aria-invalid={Boolean(errors.pickupLocation)}
              className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#202B36] bg-white placeholder:text-slate-400 ${
                errors.pickupLocation ? 'border-red-500' : 'border-slate-300 focus:border-[#10243A]'
              }`}
            />
            {errors.pickupLocation && <p className="mt-1 text-xs text-red-600">{errors.pickupLocation}</p>}
          </div>

          <div>
            <label htmlFor={`delivery-${sourcePage}`} className="block text-xs font-semibold text-[#10243A] mb-1.5">
              Delivery Location <span className="text-red-600">*</span>
            </label>
            <input
              id={`delivery-${sourcePage}`}
              type="text"
              required
              value={values.deliveryLocation}
              onChange={(e) => updateField('deliveryLocation', e.target.value)}
              placeholder="Destination City (e.g., Peenya, Bengaluru)"
              aria-invalid={Boolean(errors.deliveryLocation)}
              className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#202B36] bg-white placeholder:text-slate-400 ${
                errors.deliveryLocation ? 'border-red-500' : 'border-slate-300 focus:border-[#10243A]'
              }`}
            />
            {errors.deliveryLocation && <p className="mt-1 text-xs text-red-600">{errors.deliveryLocation}</p>}
          </div>

          <div>
            <label htmlFor={`cargo-${sourcePage}`} className="block text-xs font-semibold text-[#10243A] mb-1.5">
              Cargo Type <span className="text-red-600">*</span>
            </label>
            <input
              id={`cargo-${sourcePage}`}
              type="text"
              required
              value={values.cargoType}
              onChange={(e) => updateField('cargoType', e.target.value)}
              placeholder="e.g., Palletized FMCG, Machinery, Cartons"
              aria-invalid={Boolean(errors.cargoType)}
              className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#202B36] bg-white placeholder:text-slate-400 ${
                errors.cargoType ? 'border-red-500' : 'border-slate-300 focus:border-[#10243A]'
              }`}
            />
            {errors.cargoType && <p className="mt-1 text-xs text-red-600">{errors.cargoType}</p>}
          </div>

          <div>
            <label htmlFor={`weight-${sourcePage}`} className="block text-xs font-semibold text-[#10243A] mb-1.5">
              Approximate Cargo Weight
            </label>
            <input
              id={`weight-${sourcePage}`}
              type="text"
              value={values.cargoWeight}
              onChange={(e) => updateField('cargoWeight', e.target.value)}
              placeholder="e.g., 3.5 Ton / 1,200 kg"
              className="w-full rounded-lg border border-slate-300 focus:border-[#10243A] px-3.5 py-2.5 text-sm text-[#202B36] bg-white placeholder:text-slate-400"
            />
          </div>
        </div>

        <div>
          <label htmlFor={`notes-${sourcePage}`} className="block text-xs font-semibold text-[#10243A] mb-1.5">
            Additional Requirements
          </label>
          <textarea
            id={`notes-${sourcePage}`}
            rows={compact ? 2 : 3}
            value={values.requirements}
            onChange={(e) => updateField('requirements', e.target.value)}
            placeholder="Loading date, closed vs. open body preference, dimensions, or dock timings..."
            className="w-full rounded-lg border border-slate-300 focus:border-[#10243A] px-3.5 py-2.5 text-sm text-[#202B36] bg-white placeholder:text-slate-400"
          />
        </div>

        {/* Status Messages */}
        {submitState.status === 'success' && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-3 text-sm text-emerald-900" role="status">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <p>{submitState.message}</p>
          </div>
        )}

        {(submitState.status === 'unconfigured' || submitState.status === 'error') && (
          <div className="rounded-xl bg-amber-50 border border-amber-300 p-4 space-y-3 text-sm text-amber-950" role="alert">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <p className="leading-relaxed">{submitState.message}</p>
            </div>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#15803D] hover:bg-[#166534] px-4 py-2 text-xs font-semibold text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> Send Filled Enquiry on WhatsApp
              </a>
              <a
                href={`mailto:${COMPANY.contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-4 py-2 text-xs font-semibold text-[#10243A] transition-colors"
              >
                <Mail className="w-4 h-4" /> Send via Email Client
              </a>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          <button
            type="submit"
            disabled={submitState.status === 'submitting'}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#F47B35] hover:bg-[#E06720] disabled:opacity-60 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
            {submitState.status === 'submitting' ? 'Submitting...' : 'Submit Quote Request'}
          </button>

          <a
            href={whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#15803D] hover:bg-[#166534] px-5 py-3 text-sm font-semibold text-white transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp Enquiry
          </a>

          <a
            href={COMPANY.contact.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 px-4 py-3 text-sm font-semibold text-[#10243A] transition-colors"
            aria-label="Call dispatch team"
          >
            <Phone className="w-4 h-4 text-[#F47B35]" />
            <span>Call</span>
          </a>
        </div>
      </form>
    </div>
  );
};
