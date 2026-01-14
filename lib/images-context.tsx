"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface ImagesConfig {
  logo: string
  heroPromo: string
  serviceOilChange: string
  serviceBrakePads: string
  serviceBrakeDiscs: string
  serviceBattery: string
}

interface ImagesContextType {
  images: ImagesConfig
  updateImage: (key: keyof ImagesConfig, url: string) => void
  resetToDefaults: () => void
}

const defaultImages: ImagesConfig = {
  logo: "/images/api-attachments-jhc7o0qi1t1vdksbdw1sg.jpg",
  heroPromo:
    "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/059c4771-00d6-427e-87ed-aec798f44573.png",
  serviceOilChange:
    "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/c42e52bf-345b-4141-9e8d-db52aaaeeb27.png",
  serviceBrakePads:
    "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/dd342f94-5c30-4f8e-b750-2a188ee9865a.png",
  serviceBrakeDiscs:
    "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/6f231644-e1ee-4d37-a204-58279baa2ac8.png",
  serviceBattery:
    "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/eaaa5bda-5e3d-4d49-a36f-b57fc857d19e.png",
}

const ImagesContext = createContext<ImagesContextType | undefined>(undefined)

export function ImagesProvider({ children }: { children: ReactNode }) {
  const [images, setImages] = useState<ImagesConfig>(defaultImages)

  useEffect(() => {
    const saved = localStorage.getItem("dba_images")
    if (saved) {
      try {
        setImages(JSON.parse(saved))
      } catch (e) {
        console.error("Failed to load images config:", e)
      }
    }
  }, [])

  const updateImage = (key: keyof ImagesConfig, url: string) => {
    const updated = { ...images, [key]: url }
    setImages(updated)
    localStorage.setItem("dba_images", JSON.stringify(updated))
  }

  const resetToDefaults = () => {
    setImages(defaultImages)
    localStorage.setItem("dba_images", JSON.stringify(defaultImages))
  }

  return <ImagesContext.Provider value={{ images, updateImage, resetToDefaults }}>{children}</ImagesContext.Provider>
}

export function useImages() {
  const context = useContext(ImagesContext)
  if (!context) {
    throw new Error("useImages must be used within ImagesProvider")
  }
  return context
}
