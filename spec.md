# Krupa Medical Store

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Homepage with hero banner, featured medicines, and store highlights
- Medicines page with product listings, search bar, category filters, and add-to-cart
- Prescription upload section on the medicines page (upload image/PDF)
- About page with store name, address, phone, working hours, and brief description
- Contact page with contact form (name, email, message) and store contact details
- Shopping cart state (add/remove items, view cart)
- Backend: medicine catalog (name, price, category, description, stock), prescription upload storage, contact message storage

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Select blob-storage component for prescription file uploads
2. Generate Motoko backend with:
   - Medicine type (id, name, category, price, description, stock, imageUrl)
   - Seed medicine data
   - addMedicine, getMedicines, searchMedicines query/update calls
   - Prescription upload via blob-storage
   - Contact message submission (name, email, message) and listing
3. Frontend pages:
   - App.tsx with routing (Home, Medicines, About, Contact)
   - Navbar with links and cart icon
   - HomePage: hero, featured medicines grid, call-to-action
   - MedicinesPage: search input, category filter tabs, medicine cards, prescription upload section
   - AboutPage: store info, address, hours
   - ContactPage: contact form, store contact details
   - CartSheet: slide-out cart with items and total
4. Wire blob-storage for prescription upload on MedicinesPage
5. Validate and deploy
