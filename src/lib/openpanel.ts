import { OpenPanel } from "@openpanel/web"

const clientId = process.env.NEXT_PUBLIC_OPENPANEL_CLIENT_ID

/** Analytics stay off until a client ID is set, and always in development. */
export const op = new OpenPanel({
  clientId: clientId ?? "",
  trackScreenViews: true,
  disabled: process.env.NODE_ENV !== "production" || !clientId,
})
