"use client"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { motion } from "motion/react"

const HeroSection = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ ease: "easeOut", duration: 2 }}
      className="relative overflow-hidden py-20 sm:py-32">
      <div className="container">
        <div className="text-center">
          <h2 className="text-4xl sm:text-6xl font-bold text-foreground mb-6 leading-tight">
            Land your dream job with{" "}
            <span className="underline text-xl md:text-6xl font-bold bg-gradient-to-r from-pink-400 to-violet-500 text-transparent bg-clip-text ">AI-powered</span>{" "}
            job preparation
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Skip the guesswork and accelerate your job search. Our AI platform
            eliminates interview anxiety, optimizes your resume, and gives you
            the technical edge to land offers faster.
          </p>
          <Button size="lg" className="h-12 px-6 text-base" asChild>
            <Link href="/app">Get Started for Free</Link>
          </Button>
        </div>
      </div>
    </motion.section>

  )
}
export default HeroSection