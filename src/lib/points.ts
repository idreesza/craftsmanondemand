/**
 * Worker points. They are worked out from what the worker has done rather than
 * stored, so anyone who verified before points existed counts too.
 * No page lists real workers yet; when one does, list more points first.
 */
export const EMAIL_VERIFIED_POINTS = 10;

export function workerPoints(worker: { emailVerifiedAt: Date | null }): number {
  return worker.emailVerifiedAt ? EMAIL_VERIFIED_POINTS : 0;
}
