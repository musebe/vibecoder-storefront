
# Vibecoder Storefront 📸

### Agentic Asset Ingestion & AI Product Photography Pipeline

Vibecoder Storefront is a high-fidelity "Art Director" agent that transforms raw product photography into studio-grade assets using Generative AI. 

Unlike traditional editors that create messy duplicate files, this project uses a **Virtual Mastering** architecture: AI transformations are stored as metadata "recipes" directly on the original asset, ensuring a clean Single Source of Truth.

![Vibecoder Preview](https://res.cloudinary.com/demo-article-projects/image/upload/v1771287526/Articles-Images/Screenshot_2026-02-17_at_03.17.26.png)

## ✨ Key Features

* **🎨 AI Art Director:** Configure Generative Restore, Background Replacement, Recoloring, and Object Replacement via a simple UI.
* **🧠 Virtual Mastering:** "Saves" are instant and storage-efficient. We patch the `mastered_chain` into the asset's Cloudinary context instead of generating new files.
* **⚡ Instant Sync:** Bypasses standard search indexing delays by reading directly from the Admin API for real-time gallery updates.
* **📐 Zero-Distortion Studio:** Custom `object-contain` comparison sliders ensure product aspect ratios (cameras, headphones, apparel) are never stretched or cropped.
* **📂 Persistent Archive:** A dedicated gallery that "hydrates" AI states from metadata, allowing you to rework assets days later without losing context.

## 🛠️ Tech Stack

* **Framework:** [TanStack Start](https://tanstack.com/start/latest) (React + Server Functions)
* **Language:** TypeScript
* **Styling:** Tailwind CSS
* **Image Intelligence:** [Cloudinary Programmable Media](https://cloudinary.com/documentation/programmable_media_overview)
    * Upload Widget (Signed)
    * Admin API (Resource Management)
    * Generative AI Effects (`gen_restore`, `gen_replace`, etc.)

## Getting Started

### 1. Prerequisites
You need a [Cloudinary Account](https://cloudinary.com/users/register/free). 
* Note your **Cloud Name**, **API Key**, and **API Secret**.
* Enable **Unsigned Uploads** (optional, but we use a signed flow by default).

### 2. Installation

```bash
# Clone the repository
git clone [https://github.com/your-username/vibecoder-storefront.git](https://github.com/your-username/vibecoder-storefront.git)

# Install dependencies
npm install

```

### 3. Environment Configuration

Create a `.env` file in the root directory:

```env
# Client-Side (Vite)
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name

# Server-Side (TanStack Functions)
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

```

### 4. Run Development Server

```bash
npm run dev

```

Visit `http://localhost:3000` to start the agent.

## 🧩 Architecture: Virtual Mastering

This project moves away from the "File-Based" editing model to a "Metadata-Based" model.

### The Problem with File-Based Editing

1. **User uploads** `shoe_raw.jpg`.
2. **User adds AI background.** System saves `shoe_edited_v1.jpg`.
3. **User fixes lighting.** System saves `shoe_edited_v2.jpg`.
4. **Result:** Your storage is cluttered with duplicates, and you lose the link to the original.

### The Vibecoder Solution

1. **User uploads** `shoe_raw.jpg`.
2. **User Configures AI.** The App generates a transformation string:
`e_gen_restore/e_gen_background_replace:prompt_studio`
3. **User Clicks Save.** The system **does not** create an image. Instead, it updates the metadata of `shoe_raw.jpg`:
```json
{
  "context": {
    "mastered_chain": "e_gen_restore/e_gen_background_replace:prompt_studio"
  }
}

```


4. **Gallery Load:** The frontend fetches the raw image + the metadata string and reconstructs the "Mastered" view on the fly.

## 📂 Project Structure

```text
src/
├── features/
│   └── upload/
│       ├── components/
│       │   ├── AIControlPanel.tsx   # The "Art Director" form
│       │   ├── AIPreview.tsx        # Orchestrator for Before/After views
│       │   ├── CompareSlider.tsx    # Anti-distortion visualizer
│       │   ├── ActionBar.tsx        # Smart buttons (Save/Download/Open)
│       │   └── UploadZone.tsx       # Drag & Drop handler
│       └── server/
│           └── upload.fn.ts         # Server functions (Admin API, Signing)
├── routes/
│   ├── index.tsx                    # Homepage (Active Workspace)
│   └── gallery.tsx                  # Archive (Read-Only/Rework)
└── lib/
    └── cloudinary.ts                # SDK Configuration

