import type { Locale } from "@/lib/i18n/config";
import { OFFICE } from "@/lib/booking/config";

type FormatArgs = { format: string; onlineMeetingUrl: string | null; phone: string | null };

export type EmailStrings = {
  confirmSubject: (ref: string) => string;
  reminderSubject: (ref: string) => string;
  cancelSubject: (ref: string) => string;
  greeting: (name: string) => string;
  confirmedIntro: string;
  reminderIntro: string;
  cancelledIntro: string;
  whenLabel: string;
  formatLabel: string;
  refLabel: string;
  manageCta: string;
  manageNote: string;
  tzNote: string;
  signoff: string;
  formatLine: (a: FormatArgs) => string;
};

const office = `${OFFICE.line1}, ${OFFICE.line2}`;

export const EMAIL_STRINGS: Record<Locale, EmailStrings> = {
  de: {
    confirmSubject: (r) => `Termin bestätigt · ${r}`,
    reminderSubject: (r) => `Erinnerung an Ihren Termin morgen · ${r}`,
    cancelSubject: (r) => `Termin storniert · ${r}`,
    greeting: (n) => `Hallo ${n},`,
    confirmedIntro: "Ihr Termin ist bestätigt. Wir freuen uns auf das Gespräch.",
    reminderIntro: "eine kurze Erinnerung an Ihren Termin morgen.",
    cancelledIntro: "Ihr Termin wurde storniert. Buchen Sie bei Bedarf gerne einen neuen.",
    whenLabel: "Zeitpunkt",
    formatLabel: "Format",
    refLabel: "Referenz",
    manageCta: "Termin ändern oder absagen",
    manageNote: "Über diesen Link können Sie den Termin verwalten.",
    tzNote: "Alle Zeiten in Schweizer Zeit.",
    signoff: "Amin Barraza · Finanzberatung",
    formatLine: (a) =>
      a.format === "phone"
        ? `Telefongespräch. Sie werden zur vereinbarten Zeit auf ${a.phone ?? "Ihrer Nummer"} angerufen.`
        : a.format === "online"
          ? `Online-Videocall.${a.onlineMeetingUrl ? ` Link: ${a.onlineMeetingUrl}` : " Den Link finden Sie in dieser E-Mail."}`
          : `Vor Ort: ${office}.`,
  },
  en: {
    confirmSubject: (r) => `Appointment confirmed · ${r}`,
    reminderSubject: (r) => `Reminder: your appointment tomorrow · ${r}`,
    cancelSubject: (r) => `Appointment cancelled · ${r}`,
    greeting: (n) => `Hello ${n},`,
    confirmedIntro: "Your appointment is confirmed. We look forward to speaking with you.",
    reminderIntro: "a quick reminder about your appointment tomorrow.",
    cancelledIntro: "Your appointment has been cancelled. Feel free to book a new one anytime.",
    whenLabel: "When",
    formatLabel: "Format",
    refLabel: "Reference",
    manageCta: "Reschedule or cancel",
    manageNote: "Use this link to manage your appointment.",
    tzNote: "All times in Swiss time.",
    signoff: "Amin Barraza · Financial advice",
    formatLine: (a) =>
      a.format === "phone"
        ? `Phone call. You will be called at the agreed time on ${a.phone ?? "your number"}.`
        : a.format === "online"
          ? `Online video call.${a.onlineMeetingUrl ? ` Link: ${a.onlineMeetingUrl}` : " You will find the link in this email."}`
          : `In person: ${office}.`,
  },
  fr: {
    confirmSubject: (r) => `Rendez-vous confirmé · ${r}`,
    reminderSubject: (r) => `Rappel: votre rendez-vous demain · ${r}`,
    cancelSubject: (r) => `Rendez-vous annulé · ${r}`,
    greeting: (n) => `Bonjour ${n},`,
    confirmedIntro: "Votre rendez-vous est confirmé. Au plaisir de vous parler.",
    reminderIntro: "un petit rappel concernant votre rendez-vous de demain.",
    cancelledIntro: "Votre rendez-vous a été annulé. N'hésitez pas à en réserver un nouveau.",
    whenLabel: "Quand",
    formatLabel: "Format",
    refLabel: "Référence",
    manageCta: "Modifier ou annuler",
    manageNote: "Utilisez ce lien pour gérer votre rendez-vous.",
    tzNote: "Toutes les heures en heure suisse.",
    signoff: "Amin Barraza · Conseil financier",
    formatLine: (a) =>
      a.format === "phone"
        ? `Entretien téléphonique. Vous serez appelé à l'heure convenue au ${a.phone ?? "votre numéro"}.`
        : a.format === "online"
          ? `Appel vidéo en ligne.${a.onlineMeetingUrl ? ` Lien: ${a.onlineMeetingUrl}` : " Vous trouverez le lien dans cet e-mail."}`
          : `Sur place: ${office}.`,
  },
  es: {
    confirmSubject: (r) => `Cita confirmada · ${r}`,
    reminderSubject: (r) => `Recordatorio: su cita mañana · ${r}`,
    cancelSubject: (r) => `Cita cancelada · ${r}`,
    greeting: (n) => `Hola ${n},`,
    confirmedIntro: "Su cita está confirmada. Esperamos hablar con usted.",
    reminderIntro: "un breve recordatorio de su cita de mañana.",
    cancelledIntro: "Su cita ha sido cancelada. No dude en reservar una nueva cuando quiera.",
    whenLabel: "Cuándo",
    formatLabel: "Formato",
    refLabel: "Referencia",
    manageCta: "Reprogramar o cancelar",
    manageNote: "Use este enlace para gestionar su cita.",
    tzNote: "Todas las horas en hora suiza.",
    signoff: "Amin Barraza · Asesoramiento financiero",
    formatLine: (a) =>
      a.format === "phone"
        ? `Llamada telefónica. Le llamaremos a la hora acordada al ${a.phone ?? "su número"}.`
        : a.format === "online"
          ? `Videollamada en línea.${a.onlineMeetingUrl ? ` Enlace: ${a.onlineMeetingUrl}` : " Encontrará el enlace en este correo."}`
          : `En persona: ${office}.`,
  },
};

export function emailStrings(locale: string): EmailStrings {
  return EMAIL_STRINGS[(locale as Locale)] ?? EMAIL_STRINGS.de;
}
