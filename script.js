const text = "<b>HEllo Word</b>"
let r = text.length
let check = ( (r >= 7) && ((text[0] == "<") && (text[1] ==  "b") || (text[1] == 'u') || (text[1] == 's') && (text[2] == '>')) 
&& ((text[r-4] == '<') && (text[r-3] == '/' ) && (text[r-2] == text[1]) && (text[r-1] == '>') )) 
|| ((r >= 9 ) && ((text[0] == '<') && (text[1] == 'e') && (text[2] == 'm') && (text[3] == '>')) 
&& ((text[r-5] == '<') && (text[r-4] == '/') && (text[r-3] == 'e') && (text[r-2] == 'm') && (text[r-1] == '>')) ) ;
console.log(check);
