import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // ── GPU Plans ──────────────────────────────────────────
  // INR ex-GST Saver/Pro ladder; 1 credit unit = ₹1. Saver = spot/interruptible, Pro = guaranteed.
  const gpuPlans = [
    {
      e2ePlanId: "gpu-l4-saver", // placeholder until provider plan sync (supply deal)
      gpuName: "NVIDIA L4 — Saver",
      gpuShortName: "L4",
      vram: "24GB",
      vcpus: 8,
      ram: "64GB",
      storage: "200GB NVMe",
      infiniband: null,
      tier: "SAVER",
      currency: "INR",
      e2ePricePerHour: 0, // provider cost unknown until supply is signed
      wollnutPricePerHour: 59, // INR ex-GST
      wollnutPricePerMinute: 0.983333,
      available: true,
      availableCount: "1x",
      sortOrder: 1,
      category: "gpu",
    },
    {
      e2ePlanId: "gpu-l4-pro", // placeholder until provider plan sync (supply deal)
      gpuName: "NVIDIA L4 — Pro",
      gpuShortName: "L4",
      vram: "24GB",
      vcpus: 8,
      ram: "64GB",
      storage: "200GB NVMe",
      infiniband: null,
      tier: "PRO",
      currency: "INR",
      e2ePricePerHour: 0, // provider cost unknown until supply is signed
      wollnutPricePerHour: 79, // INR ex-GST
      wollnutPricePerMinute: 1.316667,
      available: true,
      availableCount: "1x",
      sortOrder: 2,
      category: "gpu",
    },
    {
      e2ePlanId: "gpu-a100-saver", // placeholder until provider plan sync (supply deal)
      gpuName: "NVIDIA A100 — Saver",
      gpuShortName: "A100",
      vram: "80GB",
      vcpus: 16,
      ram: "112GB",
      storage: "500GB NVMe",
      infiniband: null,
      tier: "SAVER",
      currency: "INR",
      e2ePricePerHour: 0, // provider cost unknown until supply is signed
      wollnutPricePerHour: 149, // INR ex-GST
      wollnutPricePerMinute: 2.483333,
      available: true,
      availableCount: "1x",
      sortOrder: 3,
      category: "gpu",
    },
    {
      e2ePlanId: "gpu-a100-pro", // placeholder until provider plan sync (supply deal)
      gpuName: "NVIDIA A100 — Pro",
      gpuShortName: "A100",
      vram: "80GB",
      vcpus: 16,
      ram: "112GB",
      storage: "500GB NVMe",
      infiniband: null,
      tier: "PRO",
      currency: "INR",
      e2ePricePerHour: 0, // provider cost unknown until supply is signed
      wollnutPricePerHour: 189, // INR ex-GST
      wollnutPricePerMinute: 3.150000,
      available: true,
      availableCount: "1x",
      sortOrder: 4,
      category: "gpu",
    },
    {
      e2ePlanId: "gpu-h100-saver", // placeholder until provider plan sync (supply deal)
      gpuName: "NVIDIA H100 — Saver",
      gpuShortName: "H100",
      vram: "80GB",
      vcpus: 16,
      ram: "200GB",
      storage: "500GB NVMe",
      infiniband: null,
      tier: "SAVER",
      currency: "INR",
      e2ePricePerHour: 0, // provider cost unknown until supply is signed
      wollnutPricePerHour: 225, // INR ex-GST
      wollnutPricePerMinute: 3.750000,
      available: true,
      availableCount: "1x",
      sortOrder: 5,
      category: "gpu",
    },
    {
      e2ePlanId: "gpu-h100-pro", // placeholder until provider plan sync (supply deal)
      gpuName: "NVIDIA H100 — Pro",
      gpuShortName: "H100",
      vram: "80GB",
      vcpus: 16,
      ram: "200GB",
      storage: "500GB NVMe",
      infiniband: null,
      tier: "PRO",
      currency: "INR",
      e2ePricePerHour: 0, // provider cost unknown until supply is signed
      wollnutPricePerHour: 299, // INR ex-GST
      wollnutPricePerMinute: 4.983333,
      available: true,
      availableCount: "1x",
      sortOrder: 6,
      category: "gpu",
    },
    {
      e2ePlanId: "gpu-h200-saver", // placeholder until provider plan sync (supply deal)
      gpuName: "NVIDIA H200 — Saver",
      gpuShortName: "H200",
      vram: "141GB",
      vcpus: 16,
      ram: "200GB",
      storage: "500GB NVMe",
      infiniband: null,
      tier: "SAVER",
      currency: "INR",
      e2ePricePerHour: 0, // provider cost unknown until supply is signed
      wollnutPricePerHour: 349, // INR ex-GST
      wollnutPricePerMinute: 5.816667,
      available: true,
      availableCount: "1x",
      sortOrder: 7,
      category: "gpu",
    },
    {
      e2ePlanId: "gpu-h200-pro", // placeholder until provider plan sync (supply deal)
      gpuName: "NVIDIA H200 — Pro",
      gpuShortName: "H200",
      vram: "141GB",
      vcpus: 16,
      ram: "200GB",
      storage: "500GB NVMe",
      infiniband: null,
      tier: "PRO",
      currency: "INR",
      e2ePricePerHour: 0, // provider cost unknown until supply is signed
      wollnutPricePerHour: 429, // INR ex-GST
      wollnutPricePerMinute: 7.150000,
      available: true,
      availableCount: "1x",
      sortOrder: 8,
      category: "gpu",
    },
    {
      e2ePlanId: "gpu-b200-saver", // placeholder until provider plan sync (supply deal)
      gpuName: "NVIDIA B200 — Saver",
      gpuShortName: "B200",
      vram: "192GB",
      vcpus: 26,
      ram: "250GB",
      storage: "500GB NVMe",
      infiniband: null,
      tier: "SAVER",
      currency: "INR",
      e2ePricePerHour: 0, // provider cost unknown until supply is signed
      wollnutPricePerHour: 499, // INR ex-GST
      wollnutPricePerMinute: 8.316667,
      available: false,
      availableCount: "1x",
      sortOrder: 9,
      category: "gpu",
    },
    {
      e2ePlanId: "gpu-b200-pro", // placeholder until provider plan sync (supply deal)
      gpuName: "NVIDIA B200 — Pro",
      gpuShortName: "B200",
      vram: "192GB",
      vcpus: 26,
      ram: "250GB",
      storage: "500GB NVMe",
      infiniband: null,
      tier: "PRO",
      currency: "INR",
      e2ePricePerHour: 0, // provider cost unknown until supply is signed
      wollnutPricePerHour: 649, // INR ex-GST
      wollnutPricePerMinute: 10.816667,
      available: true,
      availableCount: "1x",
      sortOrder: 10,
      category: "gpu",
    },
  ];

  for (const plan of gpuPlans) {
    await prisma.gPUPlan.upsert({
      where: { e2ePlanId: plan.e2ePlanId },
      update: plan,
      create: plan,
    });
  }
  // Retire legacy dollar-priced plans so they can never be sold again.
  await prisma.gPUPlan.updateMany({
    where: { e2ePlanId: { notIn: gpuPlans.map((p) => p.e2ePlanId) } },
    data: { available: false },
  });
  console.log(`✅ Seeded ${gpuPlans.length} GPU plans (INR Saver/Pro)`);

  // ── Templates ──────────────────────────────────────────
  const templates = [
    {
      name: "PyTorch 2.4 + CUDA 12.4",
      slug: "pytorch",
      description:
        "Production-ready PyTorch environment with CUDA 12.4, cuDNN 9, and pre-installed libraries including Transformers, DeepSpeed, PEFT, Accelerate, and bitsandbytes.",
      category: "General ML",
      e2eImageId: "pytorch-2.4",
      icon: "🔥",
      tags: ["pytorch", "cuda", "deep-learning", "transformers"],
      includedPackages: [
        "PyTorch 2.4",
        "CUDA 12.4",
        "cuDNN 9",
        "Transformers",
        "DeepSpeed",
        "PEFT",
        "Accelerate",
        "bitsandbytes",
      ],
      recommendedGpu: "Any GPU",
      minVram: "16GB",
      featured: true,
      sortOrder: 1,
    },
    {
      name: "TensorFlow 2.16 + CUDA 12.3",
      slug: "tensorflow",
      description:
        "Full TensorFlow setup with Keras 3, TensorBoard, TF-Serving, and CUDA acceleration for training and deploying ML models at scale.",
      category: "General ML",
      e2eImageId: "tensorflow-2.16",
      icon: "🧠",
      tags: ["tensorflow", "keras", "cuda", "ml"],
      includedPackages: [
        "TensorFlow 2.16",
        "Keras 3",
        "CUDA 12.3",
        "TensorBoard",
        "TF-Serving",
      ],
      recommendedGpu: "Any GPU",
      minVram: "16GB",
      featured: true,
      sortOrder: 2,
    },
    {
      name: "Axolotl — LLM Fine-tuning",
      slug: "axolotl",
      description:
        "Streamlined LLM fine-tuning toolkit with LoRA, QLoRA, and full fine-tuning support. Includes config-driven training with DeepSpeed and Flash Attention.",
      category: "LLM Training",
      e2eImageId: "axolotl-latest",
      icon: "🦎",
      tags: ["llm", "fine-tuning", "lora", "qlora", "axolotl"],
      includedPackages: [
        "Axolotl",
        "PyTorch 2.4",
        "Flash Attention 2",
        "DeepSpeed",
        "PEFT",
        "Transformers",
        "bitsandbytes",
      ],
      recommendedGpu: "A100 or H100",
      minVram: "40GB",
      featured: true,
      sortOrder: 3,
    },
    {
      name: "vLLM — Inference Server",
      slug: "vllm",
      description:
        "High-throughput LLM serving with PagedAttention, continuous batching, and OpenAI-compatible API. Deploy Llama, Mistral, Qwen, and more.",
      category: "LLM Inference",
      e2eImageId: "vllm-latest",
      icon: "⚡",
      tags: ["vllm", "inference", "serving", "llm", "api"],
      includedPackages: [
        "vLLM",
        "PyTorch 2.4",
        "CUDA 12.4",
        "Ray",
        "OpenAI API Server",
      ],
      recommendedGpu: "A100 or H100",
      minVram: "40GB",
      featured: true,
      sortOrder: 4,
    },
    {
      name: "ComfyUI — Image Generation",
      slug: "comfyui",
      description:
        "Node-based Stable Diffusion interface for building complex image generation workflows. Supports SDXL, SD 3, Flux, ControlNet, and custom pipelines.",
      category: "Image Generation",
      e2eImageId: "comfyui-latest",
      icon: "🎨",
      tags: ["comfyui", "stable-diffusion", "image-gen", "sdxl"],
      includedPackages: [
        "ComfyUI",
        "SDXL Models",
        "ControlNet",
        "IP-Adapter",
        "Custom Node Manager",
      ],
      recommendedGpu: "RTX 6000 Ada or A6000",
      minVram: "24GB",
      featured: true,
      sortOrder: 5,
    },
    {
      name: "Automatic1111 — Stable Diffusion",
      slug: "automatic1111",
      description:
        "Feature-rich Stable Diffusion web UI with txt2img, img2img, inpainting, extensions, and model management for image generation workflows.",
      category: "Image Generation",
      e2eImageId: "auto1111-latest",
      icon: "🖼️",
      tags: ["automatic1111", "stable-diffusion", "webui", "image-gen"],
      includedPackages: [
        "Automatic1111 WebUI",
        "SD 1.5 + SDXL",
        "ControlNet",
        "After Detailer",
        "DreamBooth",
      ],
      recommendedGpu: "A6000 or RTX 6000 Ada",
      minVram: "24GB",
      featured: false,
      sortOrder: 6,
    },
    {
      name: "Ollama — Local LLMs",
      slug: "ollama",
      description:
        "Run open-source LLMs locally with a simple API. Pre-configured for Llama 3, Mistral, Gemma, Phi-3, and Qwen with automatic model management.",
      category: "LLM Inference",
      e2eImageId: "ollama-latest",
      icon: "🦙",
      tags: ["ollama", "llm", "inference", "local", "api"],
      includedPackages: [
        "Ollama",
        "Open WebUI",
        "CUDA 12.4",
        "Model Library",
      ],
      recommendedGpu: "L4 or A6000",
      minVram: "24GB",
      featured: false,
      sortOrder: 7,
    },
    {
      name: "Kohya — Model Training",
      slug: "kohya",
      description:
        "GUI-based training toolkit for Stable Diffusion models including DreamBooth, LoRA, and Textual Inversion with configurable training parameters.",
      category: "Image Generation",
      e2eImageId: "kohya-latest",
      icon: "🎯",
      tags: ["kohya", "dreambooth", "lora", "training", "stable-diffusion"],
      includedPackages: [
        "Kohya SS GUI",
        "PyTorch 2.4",
        "CUDA 12.4",
        "xFormers",
        "Prodigy Optimizer",
      ],
      recommendedGpu: "A6000 or A100",
      minVram: "24GB",
      featured: false,
      sortOrder: 8,
    },
    {
      name: "Fooocus — Easy Image Gen",
      slug: "fooocus",
      description:
        "Simplified text-to-image generation with minimal prompt engineering. Built on SDXL with automatic quality enhancements and style presets.",
      category: "Image Generation",
      e2eImageId: "fooocus-latest",
      icon: "✨",
      tags: ["fooocus", "image-gen", "sdxl", "text-to-image"],
      includedPackages: [
        "Fooocus",
        "SDXL Base + Refiner",
        "Style Library",
        "Inpaint",
      ],
      recommendedGpu: "L4 or A6000",
      minVram: "16GB",
      featured: false,
      sortOrder: 9,
    },
    {
      name: "FastAPI + LangChain",
      slug: "fastapi-langchain",
      description:
        "Build and deploy AI-powered APIs with FastAPI and LangChain. Includes vector stores, RAG pipeline tools, and OpenAI-compatible endpoints.",
      category: "AI Development",
      e2eImageId: "fastapi-langchain",
      icon: "🔗",
      tags: ["fastapi", "langchain", "rag", "api", "python"],
      includedPackages: [
        "FastAPI",
        "LangChain",
        "ChromaDB",
        "FAISS",
        "Sentence Transformers",
        "Uvicorn",
      ],
      recommendedGpu: "L4 or A6000",
      minVram: "16GB",
      featured: false,
      sortOrder: 10,
    },
    {
      name: "JAX + Flax",
      slug: "jax",
      description:
        "High-performance ML framework with XLA compilation, automatic differentiation, and Flax neural network library for research-grade training.",
      category: "General ML",
      e2eImageId: "jax-latest",
      icon: "🧮",
      tags: ["jax", "flax", "xla", "tpu", "research"],
      includedPackages: [
        "JAX",
        "Flax",
        "Optax",
        "Orbax",
        "CUDA 12.4",
      ],
      recommendedGpu: "Any GPU",
      minVram: "16GB",
      featured: false,
      sortOrder: 11,
    },
  ];

  for (const tpl of templates) {
    await prisma.template.upsert({
      where: { slug: tpl.slug },
      update: tpl,
      create: tpl,
    });
  }
  console.log(`✅ Seeded ${templates.length} templates`);

  // ── AI Models ──────────────────────────────────────────
  const models = [
    {
      name: "Llama 3.1 405B",
      slug: "llama-3-1-405b",
      provider: "Meta",
      category: "Text Generation",
      description:
        "Meta's largest open-source LLM with 405B parameters. State-of-the-art performance on reasoning, coding, and multilingual tasks with 128K context window.",
      parameters: "405B",
      contextLength: "128K",
      vramRequired: "640GB (8x H100)",
      recommendedGpu: "H100 8x or H200 8x",
      templateSlug: "vllm",
      huggingFaceId: "meta-llama/Llama-3.1-405B-Instruct",
      licenseType: "Llama 3.1 Community",
      featured: true,
      sortOrder: 1,
    },
    {
      name: "Llama 3.1 70B",
      slug: "llama-3-1-70b",
      provider: "Meta",
      category: "Text Generation",
      description:
        "High-performance 70B parameter model excelling at complex reasoning, coding assistance, and instruction following with 128K context support.",
      parameters: "70B",
      contextLength: "128K",
      vramRequired: "140GB (2x A100-80GB)",
      recommendedGpu: "A100-80GB 2x or H100 1x",
      templateSlug: "vllm",
      huggingFaceId: "meta-llama/Llama-3.1-70B-Instruct",
      licenseType: "Llama 3.1 Community",
      featured: true,
      sortOrder: 2,
    },
    {
      name: "Llama 3.1 8B",
      slug: "llama-3-1-8b",
      provider: "Meta",
      category: "Text Generation",
      description:
        "Efficient 8B parameter model perfect for fine-tuning, edge deployment, and cost-effective inference. Punches above its weight class on benchmarks.",
      parameters: "8B",
      contextLength: "128K",
      vramRequired: "16GB",
      recommendedGpu: "L4 or A6000",
      templateSlug: "vllm",
      huggingFaceId: "meta-llama/Llama-3.1-8B-Instruct",
      licenseType: "Llama 3.1 Community",
      featured: false,
      sortOrder: 3,
    },
    {
      name: "DeepSeek R1",
      slug: "deepseek-r1",
      provider: "DeepSeek",
      category: "Text Generation",
      description:
        "Advanced reasoning model with chain-of-thought capabilities. Excels at math, coding, and complex multi-step problem solving with transparent reasoning traces.",
      parameters: "671B",
      contextLength: "128K",
      vramRequired: "640GB (8x H100)",
      recommendedGpu: "H100 8x or H200 4x",
      templateSlug: "vllm",
      huggingFaceId: "deepseek-ai/DeepSeek-R1",
      licenseType: "MIT",
      featured: true,
      sortOrder: 4,
    },
    {
      name: "DeepSeek V3",
      slug: "deepseek-v3",
      provider: "DeepSeek",
      category: "Text Generation",
      description:
        "MoE architecture with 671B total parameters (37B active). Top-tier performance on coding, math, and general tasks with efficient inference.",
      parameters: "671B (37B active)",
      contextLength: "128K",
      vramRequired: "320GB (4x H100)",
      recommendedGpu: "H100 4x or H200 4x",
      templateSlug: "vllm",
      huggingFaceId: "deepseek-ai/DeepSeek-V3",
      licenseType: "MIT",
      featured: true,
      sortOrder: 5,
    },
    {
      name: "Mistral Large 2",
      slug: "mistral-large-2",
      provider: "Mistral AI",
      category: "Text Generation",
      description:
        "Mistral's flagship 123B parameter model with strong multilingual support, function calling, and JSON output. Competitive with GPT-4 on key benchmarks.",
      parameters: "123B",
      contextLength: "128K",
      vramRequired: "160GB (2x H100)",
      recommendedGpu: "H100 2x or A100-80GB 4x",
      templateSlug: "vllm",
      huggingFaceId: "mistralai/Mistral-Large-Instruct-2407",
      licenseType: "Apache 2.0",
      featured: false,
      sortOrder: 6,
    },
    {
      name: "Mixtral 8x22B",
      slug: "mixtral-8x22b",
      provider: "Mistral AI",
      category: "Text Generation",
      description:
        "Sparse mixture-of-experts model with 176B total parameters (44B active per forward pass). Excellent throughput and quality for production workloads.",
      parameters: "176B (44B active)",
      contextLength: "64K",
      vramRequired: "160GB (2x A100-80GB)",
      recommendedGpu: "A100-80GB 2x or H100 2x",
      templateSlug: "vllm",
      huggingFaceId: "mistralai/Mixtral-8x22B-Instruct-v0.1",
      licenseType: "Apache 2.0",
      featured: false,
      sortOrder: 7,
    },
    {
      name: "Qwen 2.5 72B",
      slug: "qwen-2-5-72b",
      provider: "Alibaba",
      category: "Text Generation",
      description:
        "Alibaba's 72B model with strong coding and math performance. Supports 32+ languages with excellent instruction following and structured output.",
      parameters: "72B",
      contextLength: "128K",
      vramRequired: "140GB (2x A100-80GB)",
      recommendedGpu: "A100-80GB 2x or H100 1x",
      templateSlug: "vllm",
      huggingFaceId: "Qwen/Qwen2.5-72B-Instruct",
      licenseType: "Apache 2.0",
      featured: false,
      sortOrder: 8,
    },
    {
      name: "Stable Diffusion XL",
      slug: "sdxl",
      provider: "Stability AI",
      category: "Image Generation",
      description:
        "State-of-the-art text-to-image model generating 1024x1024 images with exceptional detail, composition, and prompt adherence. Supports ControlNet and LoRA.",
      parameters: "6.6B",
      contextLength: null,
      vramRequired: "16GB",
      recommendedGpu: "L4 or A6000",
      templateSlug: "comfyui",
      huggingFaceId: "stabilityai/stable-diffusion-xl-base-1.0",
      licenseType: "OpenRAIL++",
      featured: true,
      sortOrder: 9,
    },
    {
      name: "FLUX.1 Dev",
      slug: "flux-1-dev",
      provider: "Black Forest Labs",
      category: "Image Generation",
      description:
        "Next-generation image model with superior text rendering, photorealism, and prompt understanding. 12B parameter rectified flow transformer architecture.",
      parameters: "12B",
      contextLength: null,
      vramRequired: "24GB",
      recommendedGpu: "A6000 or RTX 6000 Ada",
      templateSlug: "comfyui",
      huggingFaceId: "black-forest-labs/FLUX.1-dev",
      licenseType: "FLUX.1 Non-Commercial",
      featured: true,
      sortOrder: 10,
    },
    {
      name: "Whisper Large V3",
      slug: "whisper-large-v3",
      provider: "OpenAI",
      category: "Speech-to-Text",
      description:
        "Best-in-class speech recognition model supporting 99+ languages with automatic language detection, translation, and timestamp generation.",
      parameters: "1.55B",
      contextLength: null,
      vramRequired: "10GB",
      recommendedGpu: "L4",
      templateSlug: "pytorch",
      huggingFaceId: "openai/whisper-large-v3",
      licenseType: "Apache 2.0",
      featured: false,
      sortOrder: 11,
    },
    {
      name: "Phi-3 Medium 128K",
      slug: "phi-3-medium",
      provider: "Microsoft",
      category: "Text Generation",
      description:
        "Microsoft's efficient 14B model with 128K context. Exceptional reasoning for its size, optimized for on-device and edge deployment scenarios.",
      parameters: "14B",
      contextLength: "128K",
      vramRequired: "24GB",
      recommendedGpu: "L4 or A6000",
      templateSlug: "ollama",
      huggingFaceId: "microsoft/Phi-3-medium-128k-instruct",
      licenseType: "MIT",
      featured: false,
      sortOrder: 12,
    },
  ];

  for (const model of models) {
    await prisma.aIModel.upsert({
      where: { slug: model.slug },
      update: model,
      create: model,
    });
  }
  console.log(`✅ Seeded ${models.length} AI models`);

  console.log("🎉 Seeding complete!");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
