// swift mask.swift outDir img... : writes a subject mask for each picture (macOS Vision)
import Vision; import CoreImage; import Foundation
let a = CommandLine.arguments; let ctx = CIContext()
for p in a.dropFirst(2) { autoreleasepool {
  let u = URL(fileURLWithPath: p); let h = VNImageRequestHandler(url: u); let r = VNGenerateForegroundInstanceMaskRequest()
  do { try h.perform([r]); guard let o = r.results?.first else { print("none", p); return }
    let b = try o.generateScaledMaskForImage(forInstances: o.allInstances, from: h)
    try ctx.writePNGRepresentation(of: CIImage(cvPixelBuffer: b), to: URL(fileURLWithPath: a[1] + "/" + u.deletingPathExtension().lastPathComponent + ".png"), format: .L8, colorSpace: CGColorSpace(name: CGColorSpace.linearGray)!)
  } catch { print(p, error) } } }
