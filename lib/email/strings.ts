import type { Locale } from "@/lib/i18n/config";
import { OFFICE } from "@/lib/booking/config";

type FormatArgs = { format: string; onlineMeetingUrl: string | null; phone: string | null };

export type EmailStrings = {
  confirmSubject: (ref: string) => string;
  requestSubject: (ref: string) => string;
  reminderSubject: (ref: string) => string;
  cancelSubject: (ref: string) => string;
  rejectSubject: (ref: string) => string;
  greeting: (name: string) => string;
  confirmedIntro: string;
  requestIntro: string;
  reminderIntro: string;
  cancelledIntro: string;
  rejectedIntro: string;
  whenLabel: string;
  formatLabel: string;
  refLabel: string;
  manageCta: string;
  withdrawCta: string;
  bookNewCta: string;
  manageNote: string;
  tzNote: string;
  signoff: string;
  formatLine: (a: FormatArgs) => string;
  formatPlain: (format: string) => string;
};

const office = `${OFFICE.line1}, ${OFFICE.line2}`;

export const EMAIL_STRINGS: Record<Locale, EmailStrings> = {
  de: {
    confirmSubject: (r) => `Termin bestätigt · ${r}`,
    requestSubject: (r) => `Anfrage erhalten · ${r}`,
    reminderSubject: (r) => `Erinnerung an Ihren Termin morgen · ${r}`,
    cancelSubject: (r) => `Termin storniert · ${r}`,
    rejectSubject: (r) => `Termin nicht möglich · ${r}`,
    greeting: (n) => `Hallo ${n},`,
    confirmedIntro: "Ihr Termin ist bestätigt. Wir freuen uns auf das Gespräch.",
    requestIntro:
      "vielen Dank für Ihre Anfrage. Amin prüft den Termin und bestätigt ihn in Kürze. Sie erhalten dann eine separate Bestätigung mit allen Details.",
    reminderIntro: "eine kurze Erinnerung an Ihren Termin morgen.",
    cancelledIntro: "Ihr Termin wurde storniert. Buchen Sie bei Bedarf gerne einen neuen.",
    rejectedIntro:
      "leider lässt sich dieser Termin nicht bestätigen. Bitte wählen Sie einen anderen Zeitpunkt, wir freuen uns auf Sie.",
    whenLabel: "Zeitpunkt",
    formatLabel: "Format",
    refLabel: "Referenz",
    manageCta: "Termin ändern oder absagen",
    withdrawCta: "Anfrage zurückziehen",
    bookNewCta: "Neuen Termin anfragen",
    manageNote: "Über diesen Link können Sie den Termin verwalten.",
    tzNote: "Alle Zeiten in Schweizer Zeit.",
    signoff: "Amin Barraza · Finanzberatung",
    formatLine: (a) =>
      a.format === "phone"
        ? `Telefongespräch. Sie werden zur vereinbarten Zeit auf ${a.phone ?? "Ihrer Nummer"} angerufen.`
        : a.format === "online"
          ? `Online-Videocall.${a.onlineMeetingUrl ? ` Link: ${a.onlineMeetingUrl}` : " Den Link finden Sie in dieser E-Mail."}`
          : `Vor Ort: ${office}.`,
    formatPlain: (f) =>
      f === "phone" ? "Telefongespräch" : f === "online" ? "Online-Videocall" : `Vor Ort: ${office}`,
  },
  en: {
    confirmSubject: (r) => `Appointment confirmed · ${r}`,
    requestSubject: (r) => `Request received · ${r}`,
    reminderSubject: (r) => `Reminder: your appointment tomorrow · ${r}`,
    cancelSubject: (r) => `Appointment cancelled · ${r}`,
    rejectSubject: (r) => `Appointment not possible · ${r}`,
    greeting: (n) => `Hello ${n},`,
    confirmedIntro: "Your appointment is confirmed. We look forward to speaking with you.",
    requestIntro:
      "thank you for your request. Amin will review and confirm the appointment shortly. You will then receive a separate confirmation with all the details.",
    reminderIntro: "a quick reminder about your appointment tomorrow.",
    cancelledIntro: "Your appointment has been cancelled. Feel free to book a new one anytime.",
    rejectedIntro:
      "unfortunately this appointment cannot be confirmed. Please choose another time, we look forward to seeing you.",
    whenLabel: "When",
    formatLabel: "Format",
    refLabel: "Reference",
    manageCta: "Reschedule or cancel",
    withdrawCta: "Withdraw request",
    bookNewCta: "Request a new appointment",
    manageNote: "Use this link to manage your appointment.",
    tzNote: "All times in Swiss time.",
    signoff: "Amin Barraza · Financial advice",
    formatLine: (a) =>
      a.format === "phone"
        ? `Phone call. You will be called at the agreed time on ${a.phone ?? "your number"}.`
        : a.format === "online"
          ? `Online video call.${a.onlineMeetingUrl ? ` Link: ${a.onlineMeetingUrl}` : " You will find the link in this email."}`
          : `In person: ${office}.`,
    formatPlain: (f) =>
      f === "phone" ? "Phone call" : f === "online" ? "Online video call" : `In person: ${office}`,
  },
  fr: {
    confirmSubject: (r) => `Rendez-vous confirmé · ${r}`,
    requestSubject: (r) => `Demande reçue · ${r}`,
    reminderSubject: (r) => `Rappel: votre rendez-vous demain · ${r}`,
    cancelSubject: (r) => `Rendez-vous annulé · ${r}`,
    rejectSubject: (r) => `Rendez-vous impossible · ${r}`,
    greeting: (n) => `Bonjour ${n},`,
    confirmedIntro: "Votre rendez-vous est confirmé. Au plaisir de vous parler.",
    requestIntro:
      "merci pour votre demande. Amin va vérifier et confirmer le rendez-vous sous peu. Vous recevrez ensuite une confirmation séparée avec tous les détails.",
    reminderIntro: "un petit rappel concernant votre rendez-vous de demain.",
    cancelledIntro: "Votre rendez-vous a été annulé. N'hésitez pas à en réserver un nouveau.",
    rejectedIntro:
      "malheureusement, ce rendez-vous ne peut pas être confirmé. Veuillez choisir un autre créneau, au plaisir de vous voir.",
    whenLabel: "Quand",
    formatLabel: "Format",
    refLabel: "Référence",
    manageCta: "Modifier ou annuler",
    withdrawCta: "Retirer la demande",
    bookNewCta: "Demander un nouveau rendez-vous",
    manageNote: "Utilisez ce lien pour gérer votre rendez-vous.",
    tzNote: "Toutes les heures en heure suisse.",
    signoff: "Amin Barraza · Conseil financier",
    formatLine: (a) =>
      a.format === "phone"
        ? `Entretien téléphonique. Vous serez appelé à l'heure convenue au ${a.phone ?? "votre numéro"}.`
        : a.format === "online"
          ? `Appel vidéo en ligne.${a.onlineMeetingUrl ? ` Lien: ${a.onlineMeetingUrl}` : " Vous trouverez le lien dans cet e-mail."}`
          : `Sur place: ${office}.`,
    formatPlain: (f) =>
      f === "phone" ? "Entretien téléphonique" : f === "online" ? "Appel vidéo en ligne" : `Sur place: ${office}`,
  },
  es: {
    confirmSubject: (r) => `Cita confirmada · ${r}`,
    requestSubject: (r) => `Solicitud recibida · ${r}`,
    reminderSubject: (r) => `Recordatorio: su cita mañana · ${r}`,
    cancelSubject: (r) => `Cita cancelada · ${r}`,
    rejectSubject: (r) => `Cita no posible · ${r}`,
    greeting: (n) => `Hola ${n},`,
    confirmedIntro: "Su cita está confirmada. Esperamos hablar con usted.",
    requestIntro:
      "gracias por su solicitud. Amin la revisará y confirmará la cita en breve. Después recibirá una confirmación aparte con todos los detalles.",
    reminderIntro: "un breve recordatorio de su cita de mañana.",
    cancelledIntro: "Su cita ha sido cancelada. No dude en reservar una nueva cuando quiera.",
    rejectedIntro:
      "lamentablemente esta cita no se puede confirmar. Por favor elija otro horario, le esperamos.",
    whenLabel: "Cuándo",
    formatLabel: "Formato",
    refLabel: "Referencia",
    manageCta: "Reprogramar o cancelar",
    withdrawCta: "Retirar la solicitud",
    bookNewCta: "Solicitar una nueva cita",
    manageNote: "Use este enlace para gestionar su cita.",
    tzNote: "Todas las horas en hora suiza.",
    signoff: "Amin Barraza · Asesoramiento financiero",
    formatLine: (a) =>
      a.format === "phone"
        ? `Llamada telefónica. Le llamaremos a la hora acordada al ${a.phone ?? "su número"}.`
        : a.format === "online"
          ? `Videollamada en línea.${a.onlineMeetingUrl ? ` Enlace: ${a.onlineMeetingUrl}` : " Encontrará el enlace en este correo."}`
          : `En persona: ${office}.`,
    formatPlain: (f) =>
      f === "phone" ? "Llamada telefónica" : f === "online" ? "Videollamada en línea" : `En persona: ${office}`,
  },
};

export function emailStrings(locale: string): EmailStrings {
  return EMAIL_STRINGS[(locale as Locale)] ?? EMAIL_STRINGS.de;
}
