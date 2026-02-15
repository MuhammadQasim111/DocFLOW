<div align="center">
  <img src="https://raw.githubusercontent.com/lucide-react/lucide/main/icons/workflow.svg" width="80" height="80" alt="DocFlow Logo" />
  <h1>🚀 DocFlow Pro</h1>
  <p><strong>The Real-Time Intelligent Document Processing (IDP) Engine</strong></p>

  <p>
    <img src="https://img.shields.io/badge/Engine-Llama_4_Scout-blueviolet?style=for-the-badge&logo=meta" alt="Engine" />
    <img src="https://img.shields.io/badge/Speed-LPU_Accelerated-emerald?style=for-the-badge" alt="Speed" />
    <img src="https://img.shields.io/badge/UI-Next.js_16-blue?style=for-the-badge&logo=nextdotjs" alt="Framework" />
  </p>
</div>

---

## 💼 The Business Problem: The "Data Entry Task"
Modern enterprises lose thousands of man-hours every year to the **"Data Entry Task."**
*   **Inaccuracy**: Manual entry has a 1-4% error rate, leading to costly billing mistakes.
*   **Latency**: Traditional OCR takes 10-30 seconds per page and often fails on "dirty" scans or complex layouts.
*   **Cost**: Legacy enterprise solutions (ABBYY, Kofax) are prohibitively expensive and require complex training.

**DocFlow Pro** solves this by turning any document—scanned, photographed, or digital—into structured, actionable JSON data in **sub-seconds**.

---

## 🏎️ Outcompeting the Status Quo
How DocFlow Pro leaves existing competitors (AWS Textract, Tesseract, etc.) in the dust:

1.  **Intelligence over OCR**: Unlike competitors that simply look for characters, we use **Meta Llama 4 Scout Vision**. Our engine *understands* the document context, recognizing that a number next to "Total" is a currency, even if the layout is messy.
2.  **LPU Acceleration**: By leveraging **Groq's LPUs**, we process vision-to-text tokens at speeds 10x faster than traditional GPU-based cloud providers.
3.  **zero-Shot Extraction**: No need to "train" templates for every new invoice. Provide the document, and the AI discovers relevant fields dynamically.
4.  **Glassmorphism UX**: A premium dashboard designed for speed, featuring real-time extraction overlays and optimistic UI updates for instant feedback.

---

## 🛠️ The Technical Battle: Challenges & Breakthroughs

During the development of DocFlow Pro, we faced critical engineering hurdles that required innovative solutions:

### 1. The "Decommissioned Engine" Crisis
**Challenge**: Mid-development, our primary vision model was decommissioned by the provider, threatening to break the entire extraction pipeline.
**Solution**: We implemented a **Dynamic Model Migration Layer**. The system now decouples the AI logic from specific model IDs, allowing us to pivot to **Llama 4 Scout** (17B) within minutes, ensuring 100% uptime even when AI providers rotate their fleets.

### 2. The "Silent Hang" Bottleneck
**Challenge**: Traditional OCR libraries (like Tesseract) often hang on Windows servers while initializing workers, causing the UI to spin indefinitely.
**Solution**: We engineered an **Intelligence-First Dual Pipeline**. We bypass local processing entirely using a direct Base64 stream to high-performance Vision APIs, with a robust 45-second "Intellect Guard" timeout to ensure the user never sees a frozen screen.

### 3. The "Zombie Process" Conflict
**Challenge**: Next.js development on Windows often encounters "Port 3000 in use" errors due to lingering Node processes (os error 1224).
**Solution**: We integrated **Automated Dev-Ops Ops**. A custom signal handling script detects and terminates "zombie" processes and clears `.next` lock files automatically on every boot, ensuring a seamless one-command developer experience.

---

## 🏗️ Architecture
- **Frontend**: Next.js 16 (Turbopack), Tailwind CSS 4, Framer Motion.
- **Intelligence**: Groq LPU + Llama 4 Scout Vision.
- **Data Layer**: Robust server actions with optimistic client-side synchronization.
- **Safety**: Multi-stage input validation & image size optimization.

---

<div align="center">
  <p>Created with ❤️ for the future of Intelligent Workflows</p>
  <p><strong>DocFlow Pro © 2026</strong></p>
</div>
