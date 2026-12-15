/* AkariNeko – opis arkuszy grafiki (layout/)
   Gra wczytuje ten plik i arkusze PNG przy każdym uruchomieniu (także z dysku), więc:
   - podmiana grafiki w tych samych polach siatki = zmiana w grze od razu (wystarczy odświeżyć grę);
   - nowy element (np. 13. kafel, 28. dom) = narysuj go w kolejnym polu siatki i zwiększ tu "count".
   Siatka każdego arkusza: pola cell × cell px, cols kolumn, numeracja wierszy od 0 (od góry).
   Grupa z count > cols ciągnie się w kolejnych wierszach (np. 27 domów = 8+8+8+3 w wierszach 0–3).
   Wersja ciemna i jasna muszą mieć ten sam porządek: element nr k w cieniu = element nr k w świetle.
   "sheet" wskazuje arkusz z listy "sheets"; bez "sheet" = arkusz główny (src). */
window.AKARINEKO_ASSETS = window.LAMPIARZ_ASSETS = {   // druga nazwa: dla wersji gry sprzed zmiany nazwy (v6–v9)
  src: 'layout/assets.png?v=0.24.0',   // arkusz główny; ścieżka względem pliku gry (prototyp/)
  sheets: {
    houses: 'layout/assets_house.png?v=0.24.0'   // arkusz domów
  },
  size: 2048,                    // szerokość = wysokość arkusza w px (wszystkie arkusze)
  cell: 256,                     // rozmiar pola siatki
  cols: 8,                       // pól w wierszu
  whiteBackground: false,        // true = arkusz bez przezroczystości (gra usuwa białe tło filtrem)

  // arkusz główny (assets.png)
  peopleDark: { row: 0, count: 8 },    // przechodnie w cieniu
  peopleLit:  { row: 1, count: 8 },    // ci sami przechodnie w świetle
  tilesDark:  { row: 2, count: 12 },   // puste kafle w cieniu (wiersze 2–3)
  tilesLit:   { row: 4, count: 12 },   // te same kafle w świetle (wiersze 4–5)
  lamps:      { row: 6, count: 15 },   // lampiony stawiane przez gracza (wiersze 6–7); nr 0 = ikona w liczniku latarni

  // arkusz domów (assets_house.png)
  housesLit:  { sheet: 'houses', row: 0, count: 27 },  // domy z zapalonymi oknami (wiersze 0–3) – po ułożeniu planszy
  housesDark: { sheet: 'houses', row: 4, count: 27 }   // te same domy nocą (wiersze 4–7) – w trakcie gry
};
