"use server"

import nodemailer from "nodemailer"
import type { CatalogueItem } from "@/app/data/catalogue"
import { redirect } from "next/navigation"
import { cookies } from "next/headers"

const SMTP_PORT = Number(process.env.SMTP_PORT ?? 465)

if (!process.env.SMTP_HOST || !Number.isInteger(SMTP_PORT) || SMTP_PORT <= 0) {
     throw new Error("SMTP configuration is missing or invalid.")
}

// Transporter config
const transporter = nodemailer.createTransport({
     host: process.env.SMTP_HOST,
     port: SMTP_PORT,
     secure: SMTP_PORT === 465,
     connectionTimeout: 10_000,
     greetingTimeout: 10_000,
     socketTimeout: 10_000,
     auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
     },
})

type ReceiptMailData = {
     email: string
     customerName: string
     address: string
     postalCode: string
     city: string
     itemId: string
     itemTitle: string
     itemDescription: string
     itemImage: string
     itemPrice: number
     purchaseDate: Date
     quantity?: number
}

export async function sendPurchaseReceipt(item: CatalogueItem, formData: FormData): Promise<void> {
     const email = formData.get("email")
     const customerName = formData.get("cardholder")
     const address = formData.get("address")
     const postalCode = formData.get("postal-code")
     const city = formData.get("city")

     if (
          typeof email !== "string" ||
          typeof customerName !== "string" ||
          typeof address !== "string" ||
          typeof postalCode !== "string" ||
          typeof city !== "string" ||
          !email ||
          !customerName ||
          !address ||
          !postalCode ||
          !city
     ) {
          throw new Error("Tous les champs de livraison sont requis.")
     }

     await sendReceiptMail({
          email,
          customerName,
          address,
          postalCode,
          city,
          itemId: item.id,
          itemTitle: item.title,
          itemDescription: item.description,
          itemImage: item.image,
          itemPrice: item.price,
          purchaseDate: new Date(),
     })

     // create a temporary cookie to access the thank-you page
     const cookieStore = await cookies()
     cookieStore.set("purchase-confirmation", "allowed", {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          maxAge: 60,
          path: "/",
     })

     // Redirect to the thank-you page
     redirect("/thank-you")
}

export default async function sendReceiptMail(data: ReceiptMailData): Promise<void> {
     try {
          const mail = await createReceiptMail(data)
          await transporter.sendMail({
               from: '"ShredStore" <no-reply@prysm228555.fr>',
               to: data.email,
               ...mail,
          })
     } catch {
          console.error("Mail delivery failed.")
          throw new Error("Impossible d'envoyer l'e-mail.")
     }
}


const escapeHtml = (value: string) =>
     value
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/'/g, "&#39;")

async function createReceiptMail({
     email,
     customerName,
     address,
     postalCode,
     city,
     itemId,
     itemTitle,
     itemDescription,
     itemImage,
     itemPrice,
     purchaseDate,
     quantity = 1,
}: ReceiptMailData) {
     const subject = "Merci pour votre achat !"
     const purchaseDateText = new Intl.DateTimeFormat("fr-FR", {
          dateStyle: "short",
          timeStyle: "short",
     }).format(purchaseDate)
     const totalText = new Intl.NumberFormat("fr-FR", {
          style: "currency",
          currency: "EUR",
     }).format(itemPrice * quantity)
     const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "")
     const imageUrl = itemImage.startsWith("http") ? itemImage : `${siteUrl}${itemImage}`
     const safeCustomerName = escapeHtml(customerName)
     const safeEmail = escapeHtml(email)
     const safeAddress = escapeHtml(address)
     const safePostalCode = escapeHtml(postalCode)
     const safeCity = escapeHtml(city)
     const safeItemId = escapeHtml(itemId)
     const safeItemTitle = escapeHtml(itemTitle)
     const safeItemDescription = escapeHtml(itemDescription)

     const text = `Bonjour ${customerName},
Votre commande a bien été enregistrée. Voici votre reçu.

COMMANDE
Date d'achat : ${purchaseDateText}

ARTICLE
${itemTitle} (référence ${itemId})
${itemDescription}
Quantité : ${quantity}
Total payé : ${totalText}

VOS INFORMATIONS
Nom : ${customerName}
Adresse e-mail : ${email}
Adresse de facturation : ${address}, ${postalCode} ${city}`

     const html = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Confirmation de votre achat - ShredStore</title>
  <style>
    @media only screen and (max-width: 620px) {
      .container { width: 100% !important; }
      .pad { padding-left: 20px !important; padding-right: 20px !important; }
    }
  </style>
</head>
<body style="margin:0; padding:0; background-color:#7d8aab; font-family:'Noto Sans','Segoe UI',Helvetica,Arial,sans-serif; color:#000000;">

  <div style="display:none; max-height:0; overflow:hidden;">
    Merci ${safeCustomerName} ! Votre achat du ${escapeHtml(purchaseDateText)} est confirmé.
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#7d8aab;">
    <tr>
      <td align="center" style="padding:24px 12px;">

        <table role="presentation" class="container" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px; max-width:600px;">

          <tr>
            <td class="pad" style="background-color:#d6e6f8; border-radius:24px; padding:16px 32px;">
              <img src="${siteUrl}/icon.webp" alt="SHREDSTORE" width="72" style="display:block; border:0; font-size:20px; font-weight:800; font-style:italic;">
            </td>
          </tr>

          <tr><td height="16" style="font-size:0; line-height:0;">&nbsp;</td></tr>

          <tr>
            <td class="pad" style="background-color:#e8ecf4; border-radius:24px; padding:32px;">
              <h1 style="margin:0 0 8px; font-size:28px; line-height:36px;">Merci pour votre achat !</h1>
              <p style="margin:0; font-size:15px; line-height:24px; color:#374151;">
                Bonjour ${safeCustomerName}, votre commande a bien été enregistrée. Voici votre reçu.
              </p>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:24px;">
                <tr>
                  <td style="background-color:#f6f7fa; border-radius:14px; padding:16px;">
                    <div style="font-size:13px; color:#4b5563;">Date d'achat</div>
                    <div style="font-size:16px; font-weight:700; margin-top:4px;">${escapeHtml(purchaseDateText)}</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr><td height="16" style="font-size:0; line-height:0;">&nbsp;</td></tr>

          <tr>
            <td class="pad" style="background-color:#e8ecf4; border-radius:24px; padding:32px;">
              <img src="${imageUrl}" alt="Photo de l'article ${safeItemTitle}" width="536" style="display:block; width:100%; height:auto; border:0; border-radius:14px; background-color:#c3cbdd;">

              <p style="margin:24px 0 4px; font-size:13px; font-weight:700; letter-spacing:1px; color:#4b5563;">ARTICLE SÉLECTIONNÉ</p>
              <h2 style="margin:0 0 8px; font-size:28px; line-height:36px;">${safeItemTitle}</h2>
              <p style="margin:0; font-size:15px; line-height:24px; color:#374151;">${safeItemDescription}</p>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:20px; border-top:1px solid #c3cbdd;">
                <tr>
                  <td style="padding-top:16px; font-size:14px; color:#4b5563;">Référence</td>
                  <td align="right" style="padding-top:16px; font-size:14px; font-weight:700;">${safeItemId}</td>
                </tr>
                <tr>
                  <td style="padding-top:8px; font-size:14px; color:#4b5563;">Quantité</td>
                  <td align="right" style="padding-top:8px; font-size:14px; font-weight:700;">${quantity}</td>
                </tr>
                <tr>
                  <td style="padding-top:16px; font-size:16px; font-weight:700;">Total payé</td>
                  <td align="right" style="padding-top:16px; font-size:24px; font-weight:800;">${escapeHtml(totalText)}</td>
                </tr>
              </table>
            </td>
          </tr>

          <tr><td height="16" style="font-size:0; line-height:0;">&nbsp;</td></tr>

          <!-- Informations client -->
          <tr>
            <td class="pad" style="background-color:#e8ecf4; border-radius:24px; padding:32px;">
              <h2 style="margin:0 0 20px; font-size:22px;">Vos informations</h2>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="font-size:14px; line-height:22px;">
                <tr>
                  <td width="40%" valign="top" style="padding:8px 0; color:#4b5563;">Nom</td>
                  <td style="padding:8px 0; font-weight:700;">${safeCustomerName}</td>
                </tr>
                <tr>
                  <td valign="top" style="padding:8px 0; color:#4b5563;">Adresse e-mail</td>
                  <td style="padding:8px 0; font-weight:700;">${safeEmail}</td>
                </tr>
                <tr>
                  <td valign="top" style="padding:8px 0; color:#4b5563;">Adresse de facturation</td>
                  <td style="padding:8px 0; font-weight:700;">${safeAddress}<br>${safePostalCode} ${safeCity}</td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`

     return { subject, text, html }
}