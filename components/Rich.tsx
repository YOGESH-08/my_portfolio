/** Renders **key terms** in the accent colour and ==results== with a highlighter. */
export function Rich({ text }: { text: string }) {
  return text.split(/(\*\*.+?\*\*|==.+?==)/).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>
    if (part.startsWith("==")) return <mark key={i}>{part.slice(2, -2)}</mark>
    return part
  })
}
