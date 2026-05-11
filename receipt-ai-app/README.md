# Receipt-to-Form Auto-Fill Web App

An AI-powered web application built with Next.js that extracts receipt information using Gemini AI and automatically fills a review form.


## Features

- Upload receipt or ticket image/PDF
- AI-powered data extraction using Gemini API
- Auto-fill editable form
- Save extracted data into Supabase database
- Clean and responsive UI
- Supports receipt documents


## AI Prompt Used
```text
Extract the following receipt information from this image:

- merchantName
- date
- totalAmount
- currency

Return only valid JSON in this format:

{
  "merchantName": "",
  "date": "",
  "totalAmount": "",
  "currency": ""
}
```

## Extracted Fields

The application extracts:

- Merchant Name
- Date
- Total Amount
- Currency


## Tech Stack

- Next.js
- React
- Gemini AI API
- Supabase
- JavaScript


## Demo

The application workflow:

1. Upload receipt/ticket
2. Click "Extract Receipt"
3. AI extracts information
4. Form auto-fills extracted data
5. User can review/edit
6. Submit and save into database

## Notes
- Gemini AI free-tier API may occasionally hit quota/rate limits.
- A fallback demo response is included to preserve the full application workflow during testing.
- Supabase is used for cloud database storage.

## Environment Variables

Create a `.env.local` file and add:

```env
GEMINI_API_KEY=your_gemini_api_key

NEXT_PUBLIC_SUPABASE_URL=your_supabase_url

NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```