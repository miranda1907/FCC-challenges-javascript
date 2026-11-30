function detectAI(text) {

  const textArray = text.split(" ")
  const longLetters = []
  const dashes = (text.match(/-/g) || []).length
  const parentheses = (text.match(/\([^)]*\)/g) || []).length

  for ( let word of textArray) {
    if (word.length >= 7) {
      longLetters.push(word)
    }
  }

  if (longLetters.length >= 3 || dashes >= 2 || parentheses >= 2) {
    return "AI"
  }
  return "Human";
}

console.log(detectAI("The quick brown fox jumped over the lazy dog."))
console.log(detectAI("The hypersonic brown fox - jumped (over) the lazy dog."))
console.log(detectAI("Yes - you're right! I made a mistake there - let me try again."))
console.log(detectAI("The extraordinary students were studying vivaciously."))
console.log(detectAI("The (excited) student was (coding) in the library."))
