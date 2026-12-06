import { Fragment } from 'react'
import { cssVars } from '@/shared/lib'

/** Título revelado palavra a palavra (90ms entre palavras). Precisa de um ancestral com data-reveal. */
export function WordReveal({ text }: { text: string }) {
  const words = text.split(' ')
  return (
    <>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="word" style={cssVars({ '--w': index })}>
            {word}
          </span>
          {index < words.length - 1 && ' '}
        </Fragment>
      ))}
    </>
  )
}
