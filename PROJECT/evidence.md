# Însemnări de lucru / Work notes · Bit & Byte Lab

Completați numai secțiunile corespunzătoare limbii grupei. Sunt suficiente câteva rânduri pentru fiecare observație.
Complete only the sections for your group's language. A few lines are enough.
Păstrați atât predicția formulată înaintea testului, cât și concluzia de după test, chiar dacă rezultatele vă contrazic predicția.
Keep your prediction before the test and your conclusion afterwards, even if they disagree.

## RO · S05

- Predicția mea înaintea rulării testului (intrare → rezultat așteptat):
- Rezultatul observat și comparația cu predicția:
- Ce am modificat în lab.js și de ce:
- Confirmarea că modificarea apare în repository-ul meu după push:

### Informații necesare pentru reluarea lucrului

- Adresa repository-ului meu (URL):
- Folderul de pe calculator în care lucrez:
- Etapa încheiată și ramura folosită:
- Prima verificare pe care o voi face la următorul seminar:

## RO · S06

- Problema observată (intrare / rezultat așteptat / rezultat obținut):
- Ipoteza mea înainte de a consulta Gemini:
- Resursa consultată: Gemini / răspunsul didactic de rezervă:
- O afirmație precisă din răspunsul consultat:
- Rezultatul pe care îl prezice această afirmație pentru testul ales:
- Testul (intrare / rezultat așteptat / rezultat obținut), înainte și după remediere, dacă este relevant:
- Concluzia mea: ce susțin rezultatele și ce nu pot demonstra:
- Adresa sesizării (issue):
- Adresa cererii de modificare (pull request):
- Confirmarea că am integrat PR-ul, am revenit pe ramura main și am actualizat copia locală prin pull:
- Prima verificare pe care o voi face în S07:

## RO · S07

- Varianta atribuită: A (paritate pară / even) / B (paritate impară / odd):
- Testul 1, intrarea 3 (doi biți cu valoarea 1): rezultat așteptat / rezultat obținut:
- Testul 2, intrarea 7 (trei biți cu valoarea 1): rezultat așteptat / rezultat obținut:
- Testul 3, intrarea invalidă 256: rezultat așteptat / rezultat obținut:
- Instrucțiuni de pornire și limitări relevante (actualizez și README):
- Dacă am solicitat clarificări unui instrument de inteligență artificială în S07: ce informații am folosit și cum le-am verificat:
- Adresa șablonului comun din care am creat repository-ul:

Salvați aceste însemnări înainte de commitul final. După ultimul push, verificați proiectul dintr-o clonă nouă.
În Moodle, consemnați identificatorul SHA al commitului final și rezultatul verificării din clona nouă. Nu înscrieți în acest fișier identificatorul commitului care îl conține: modificarea fișierului ar necesita un alt commit, cu un alt identificator.

## EN-GB · S05

- My prediction: 0 → 00, 5 → 05, 255 → FF.
- The results matched my predictions.
- Before changing the code, I ran the baseline tests
  and all 26 passed.
- I completed toHex8() by following the example of
  toBinary8(). I changed the base to 16, added padding
  for two characters, and used toUpperCase().
- I also added a custom test for 15, expecting 0F.
- After running S05, all 32 tests passed, including
  the test for all 256 possible byte values.
- Confirmation after push: Verified that the changes
  appear on GitHub and my local working tree is clean.

### What I need to resume work

- Repository: https://github.com/banicastefan26/BTI-Byte-Lab
- Local folder: D:\UNI\AN 1 SEM 1\BTI-Byte-Lab
- Stage: S05, branch main.
- Next step: Investigate the signed byte conversion
  in S06.
## EN-GB · S06

- I noticed that 128 returned 128 instead of -128.

- At first, I thought the problem was subtracting 256.

- I used the prepared example and asked ChatGPT for help.

- I learned that the binary value can be correct even
  if the signed value is wrong.

- For 128, I expected 10000000 and -128.

- Before fixing the code, I had 35 passed and 3 failed.

- I changed > to >= because 128 was not included.

- After the change, all 38 tests passed.

- The tests show that the signed conversion works,
  but other parts of the program can still have problems.

- Issue URL:
  https://github.com/banicastefan26/BTI-Byte-Lab/issues/1

- Pull request URL:
  https://github.com/banicastefan26/BTI-Byte-Lab/pull/2

- I merged the PR, went back to main and used git pull.
  I ran S06 again and all 38 tests passed.

- Next seminar: Check my branch and run S06 again
  before starting S07.

## EN-GB · S07

- Assigned variant: A (even) / B (odd):
- Test 1, input 3 (two 1 bits): expected / observed result:
- Test 2, input 7 (three 1 bits): expected / observed result:
- Test 3, invalid input 256: expected / observed result:
- Run instructions and relevant limitations (also update README):
- If I requested AI clarification in S07: what I used and how I checked it:
- Address of the shared template from which I created my repository:

Save these notes before the final commit. After the last push, check the project from a fresh clone.
Put the final SHA and fresh-clone result in Moodle. Do not insert this file's own commit SHA here: editing it would create another version.
