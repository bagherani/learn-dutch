function dutchWords(text: string) {
  return text.toLowerCase().normalize('NFC').replace(/[’']/g, '').replace(/\p{P}/gu, ' ').trim().replace(/\s+/g, ' ')
}

export function matchesDutch(typed: string, expected: string) {
  return dutchWords(typed) === dutchWords(expected)
}

export function mentionsNoun(line: string, noun: string) {
  const name = dutchWords(noun).replace(/^(de|het) /, '')
  return ` ${dutchWords(line)} `.includes(` ${name} `)
}
