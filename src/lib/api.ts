/** The site has no server yet. Connect one here and the forms start working; nothing else needs to change. */

export class NotReadyError extends Error {}

/** Put someone on the invite list. */
export async function requestInvite(_email: string): Promise<void> {
  throw new NotReadyError("The invite list has no server yet");
}
