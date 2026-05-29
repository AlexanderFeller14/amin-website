import type { Locale } from "@/lib/i18n/config";

export type ManageStrings = {
  title: string;
  leadTemplate: string; // contains {when}
  refLabel: string;
  cancelCta: string;
  cancelledTitle: string;
  cancelledBody: string;
  alreadyCancelledBody: string;
  bookNew: string;
  invalidTitle: string;
  invalidBody: string;
  error: string;
};

export const MANAGE_STRINGS: Record<Locale, ManageStrings> = {
  de: {
    title: "Ihr Termin",
    leadTemplate: "Ihr Termin am {when}.",
    refLabel: "Referenz",
    cancelCta: "Termin absagen",
    cancelledTitle: "Termin abgesagt",
    cancelledBody: "Ihr Termin wurde abgesagt. Sie können jederzeit einen neuen buchen.",
    alreadyCancelledBody: "Dieser Termin ist bereits abgesagt.",
    bookNew: "Neuen Termin buchen",
    invalidTitle: "Link ungültig",
    invalidBody: "Dieser Link ist ungültig oder abgelaufen.",
    error: "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.",
  },
  en: {
    title: "Your appointment",
    leadTemplate: "Your appointment on {when}.",
    refLabel: "Reference",
    cancelCta: "Cancel appointment",
    cancelledTitle: "Appointment cancelled",
    cancelledBody: "Your appointment has been cancelled. You can book a new one anytime.",
    alreadyCancelledBody: "This appointment is already cancelled.",
    bookNew: "Book a new appointment",
    invalidTitle: "Invalid link",
    invalidBody: "This link is invalid or has expired.",
    error: "Something went wrong. Please try again.",
  },
  fr: {
    title: "Votre rendez-vous",
    leadTemplate: "Votre rendez-vous le {when}.",
    refLabel: "Référence",
    cancelCta: "Annuler le rendez-vous",
    cancelledTitle: "Rendez-vous annulé",
    cancelledBody: "Votre rendez-vous a été annulé. Vous pouvez en réserver un nouveau à tout moment.",
    alreadyCancelledBody: "Ce rendez-vous est déjà annulé.",
    bookNew: "Réserver un nouveau rendez-vous",
    invalidTitle: "Lien invalide",
    invalidBody: "Ce lien est invalide ou a expiré.",
    error: "Une erreur est survenue. Veuillez réessayer.",
  },
  es: {
    title: "Su cita",
    leadTemplate: "Su cita el {when}.",
    refLabel: "Referencia",
    cancelCta: "Cancelar la cita",
    cancelledTitle: "Cita cancelada",
    cancelledBody: "Su cita ha sido cancelada. Puede reservar una nueva cuando quiera.",
    alreadyCancelledBody: "Esta cita ya está cancelada.",
    bookNew: "Reservar una nueva cita",
    invalidTitle: "Enlace no válido",
    invalidBody: "Este enlace no es válido o ha caducado.",
    error: "Algo salió mal. Vuelva a intentarlo.",
  },
};

export function manageStrings(locale: string): ManageStrings {
  return MANAGE_STRINGS[(locale as Locale)] ?? MANAGE_STRINGS.de;
}
