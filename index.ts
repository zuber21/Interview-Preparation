function isPrime(n:number):boolean{
 if (n<=1)return false
 for(let i=2; i< Math.sqrt(n); i++){
  if (n%i===0) return false
 }
  return true
}
//console.log(isPrime(43))
//-------------------------------

function factorial(n:number):number{
  if(n<=1) return 1
  return n*factorial(n-1)
}
//console.log(factorial(4))
//-------------------------------

function factoriaL(n:number):number{
  let result=1
  if(n<=1) return 1

  for (let i=2; i<=n; i++){
    result*=i
  }
  return result
}
//console.log(factoriaL(4))
//-------------------------------

function reverseString(s:string):string{
  let rev:string='';

  for(let i=s.length-1; i>=0; i--){
    rev+=s[i]
  }

  return rev
}
//console.log(reverseString('zubber'))
//-------------------------------


function revWord(s:string):string{
  let S1 = s.split(" ")
  .map(word => word.split("").reverse().join("").toLowerCase())
  .join(" ")

  return S1.charAt(0).toUpperCase()+ S1.slice(1)
}
//console.log(revWord("I Love Ind"))
//-------------------------------

type r= {
  b: Record<string, number>,
  max:string[],
  min:string[]
}

function findOccurance(s:string):r {
  let b:Record<string, number>={}

  for (let i of s){
    if(b[i]){
      b[i]++
    }
    else{
      b[i]=1
    }
  }

 for (let key in b){
  if (b[key]>1){
    console.log("duplicate " + " "+ key)
  }
 }
 const value = Object.values(b)
 const max = Math.max(...value);
 const min = Math.min(...value);

 const maxOccurance = Object.keys(b).filter(i=> b[i]===max);
 const minOccurance = Object.keys(b).filter(i=> b[i]===min);
  return {b, max:maxOccurance, min:minOccurance}
}
//console.log(findOccurance("zuuubberr"))
//-------------------------------

function unique(s:string):string{
  let b:string=""
  for (let i of s){
  if(!b.includes(i))
  {
    b+=i
  }
}
  return b
}
//console.log(unique("zubberr"))
//-------------------------------

function twoSum(num: number[], target:number):number[]{
 for (let i=0; i< num.length; i++){
  for (let j=i+1; j < num.length; j++){
    if(num[i]+num[j]===target){
      return [i,j]
    }
  }
 }
 return []
}
console.log(twoSum([3,2,4], 6))
//-------------------------------


function twoSums(num: number[], target:number):number[]{
 let l = 0; let r = num.length-1;

 while( l< r){
  if (num[l]+num[r]=== target) return [l,r] 
  if(num[l]+num[r]<target) l--
  else r++ 
  }
 return[]
}
console.log(twoSum([20,40,500,90,1000], 1500))
//-------------------------------


function secondHighest(num:number[]):number {
  let highest = -Infinity;
  let second = -Infinity;
  for (let i=0; i< num.length-1; i++){
    if(num[i]>highest){
      second = highest;
      highest = num[i]
  } else if ( num[i] < highest && num[i] > second){
    second = num[i]
  }
}
return second
}
//console.log(secondHighest([2,4,5,9]))
//-------------------------------

function findFirstNonRepeatingCharacter(s:string):string | undefined {
  let b:Record<string, number>={}

  for (let i of s){
    if(!b[i]){
      b[i]=1
    }else
    {
      b[i]++
    }
  }
   for (let key in b){
    if(b[key]===1){  
      return key
      }
   }
   return undefined
}
//console.log(findFirstNonRepeatingCharacter('zzuber'))
//-------------------------------

function reverseWordTwoPointer(s:string){
  let char= s.split("");
  let left=0;
  let right=s.length-1;

 while(left<right){
  [char[left],char[right]] = [char[right],char[left]];
   left++;
   right--;
 }
 return char.join("")
}
//console.log(reverseWordTwoPointer('zuber chowki'))
//-------------------------------

function isPamaldrom(s:string):boolean{
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, "");
  let left=0;
  let right= clean.length-1;
  while(left<right){
    if((clean[left])!==(clean[right])) return false
    left++;
    right--;
}
return true
}
//console.log(isPamaldrom('madam'))
//-------------------------------

function removeDuplicateInArray(arr:number[]):number[]{
  let result:number[]=[]
  for(let i= 0; i< arr.length; i++){
    if(!result.includes(arr[i])){
      result.push(arr[i])
  }
}
  return result
}
//console.log(removeDuplicateInArray([2, 2, 7, 8]))
//-------------------------------

function removeVowels(s:string):string{
  let b:string=""
  for(let i=0; i < s.length; i++){
    if(!'aieou'.includes(s[i].toLowerCase())){
      b+=s[i]
  }
}
  return b
}
//console.log(removeVowels('Zuberr'))
//-------------------------------

function maxNumberInArray(arr:number[]):number{
  // let result= Math.max(...arr)
  // return result;
   let highest = -Infinity;
   for(let i of arr){
    if(i>highest){
      highest=i
    }
   }
   return highest
  
}
//console.log(maxNumberInArray([1,34,6,2]))
//-------------------------------

function commonElements(a: string[], b: string[]): string[] {
  const setB = new Set(b);
  const result = new Set<string>();   // Set avoids duplicates in the output

  for (const item of a) {
    if (setB.has(item)) result.add(item);
  }
  return [...result];
}
//console.log(commonElements(["apple", "banana", "cherry"], ["banana", "cherry", "date"]));
// ["banana", "cherry"]

let a = "hello";
let b = "world";

a = a + b;                              // "helloworld"
b = a.substring(0, a.length - b.length); // "hello"  (original a)
a = a.substring(b.length);              // "world"  (original b)

//console.log(a, b); // "world" "hello"
//-------------------------------

function isUnique(s:string):boolean{
  let b:Record<string,number>={}
  for(let i of s){
    if(!b[i])
    {
      b[i]=1
    } else{
      b[i]++
      return false
    }
  }
  return true
}
//console.log(isUnique('zuber'))
//-------------------------------

const extractDigits = (s: string): string => s.replace(/\D/g, "");
//console.log(extractDigits("abc123def45"));
//-------------------------------

function rotateRight(nums: number[], k: number): number[] {
  const n = nums.length;
  if (n === 0) return nums;
  //k = ((k % n) + n) % n;               // handles k > n and negative k

  return [...nums.slice(n - k), ...nums.slice(0, n - k)];
}
//console.log(rotateRight([1, 2, 3, 4, 5], 3)); 
//-------------------------------

function countWord(s:string){
  let b:Record<string,number>={};
  let word:string[]=s.split(" ");
  for(let i of word){
    if (!b[i]){
      b[i]=1
    } else{
      b[i]++
    }
  }
  for(let k in b){
    if(b[k]<=1){
      delete b[k]
    }
  }
  return b
}
//console.log(countWord("This is our is This")); 
//-------------------------------

function revWordWithSpace(s:string):string{
  let rev=""
  for (let i=s.length-1; i>=0; i--){
    rev+=s[i]
  }
  return rev
}
//console.log(revWordWithSpace("p u n e")); 
//-------------------------------

function allSubstrings(s: string): string[] {
    const result: string[] = [];
    for (let i = 0; i < s.length; i++) {
        for (let j = i + 1; j <= s.length; j++) {
            result.push(s.substring(i, j));
        }
    }
    return result;
}

console.log(allSubstrings("automation").length);

function revStringPreservingSpecialCharacter(s:string){
}

