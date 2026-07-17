"use client"

import ReactMarkdown from 'react-markdown'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Copy, Check, Share, Download } from 'lucide-react'
import { useState } from 'react'

export function BlueprintViewer({ markdown }: { markdown: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(markdown)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownload = () => {
    const blob = new Blob([markdown], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'SKILL.md'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <Card className="w-full max-w-5xl mx-auto shadow-xl bg-card border-indigo-500/20">
      <CardHeader className="flex flex-row items-center justify-between border-b pb-4 bg-muted/30">
        <CardTitle className="text-2xl font-bold">AI Architecture Instructions</CardTitle>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleCopy}>
            {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
            {copied ? 'Copied' : 'Copy'}
          </Button>
          <Button variant="default" size="sm" onClick={handleDownload}>
            <Download className="w-4 h-4 mr-2" />
            Download .md
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-8 prose dark:prose-invert max-w-none [&_pre]:whitespace-pre-wrap [&_pre]:break-words [&_code]:break-words">
        <ReactMarkdown>{markdown}</ReactMarkdown>
      </CardContent>
    </Card>
  )
}
