// ============================================================
// NutriPlan IA — Base de datos local de alimentos y recetas
// Alimentos: valores por 100 g (kcal, proteínas, grasas, carbohidratos, fibra, azúcares)
// ============================================================

const FOOD_DB = [
  // ---------- Frutas ----------
  { n: "Manzana", cat: "Frutas", kcal: 52, p: 0.3, f: 0.2, c: 14, fib: 2.4, sug: 10 },
  { n: "Plátano", cat: "Frutas", kcal: 89, p: 1.1, f: 0.3, c: 23, fib: 2.6, sug: 12 },
  { n: "Naranja", cat: "Frutas", kcal: 47, p: 0.9, f: 0.1, c: 12, fib: 2.4, sug: 9 },
  { n: "Mandarina", cat: "Frutas", kcal: 53, p: 0.8, f: 0.3, c: 13, fib: 1.8, sug: 11 },
  { n: "Fresas", cat: "Frutas", kcal: 32, p: 0.7, f: 0.3, c: 8, fib: 2, sug: 4.9 },
  { n: "Uvas", cat: "Frutas", kcal: 69, p: 0.7, f: 0.2, c: 18, fib: 0.9, sug: 16 },
  { n: "Sandía", cat: "Frutas", kcal: 30, p: 0.6, f: 0.2, c: 8, fib: 0.4, sug: 6 },
  { n: "Melón", cat: "Frutas", kcal: 34, p: 0.8, f: 0.2, c: 8, fib: 0.9, sug: 8 },
  { n: "Kiwi", cat: "Frutas", kcal: 61, p: 1.1, f: 0.5, c: 15, fib: 3, sug: 9 },
  { n: "Aguacate", cat: "Frutas", kcal: 160, p: 2, f: 15, c: 9, fib: 6.7, sug: 0.7 },
  { n: "Pera", cat: "Frutas", kcal: 57, p: 0.4, f: 0.1, c: 15, fib: 3.1, sug: 10 },
  { n: "Melocotón", cat: "Frutas", kcal: 39, p: 0.9, f: 0.3, c: 10, fib: 1.5, sug: 8.4 },
  { n: "Nectarina", cat: "Frutas", kcal: 44, p: 1.1, f: 0.3, c: 11, fib: 1.7, sug: 7.9 },
  { n: "Albaricoque", cat: "Frutas", kcal: 48, p: 1.4, f: 0.4, c: 11, fib: 2, sug: 9.2 },
  { n: "Cerezas", cat: "Frutas", kcal: 63, p: 1.1, f: 0.2, c: 16, fib: 2.1, sug: 13 },
  { n: "Ciruela", cat: "Frutas", kcal: 46, p: 0.7, f: 0.3, c: 11, fib: 1.4, sug: 10 },
  { n: "Piña", cat: "Frutas", kcal: 50, p: 0.5, f: 0.1, c: 13, fib: 1.4, sug: 10 },
  { n: "Mango", cat: "Frutas", kcal: 60, p: 0.8, f: 0.4, c: 15, fib: 1.6, sug: 14 },
  { n: "Papaya", cat: "Frutas", kcal: 43, p: 0.5, f: 0.3, c: 11, fib: 1.7, sug: 7.8 },
  { n: "Granada", cat: "Frutas", kcal: 83, p: 1.7, f: 1.2, c: 19, fib: 4, sug: 14 },
  { n: "Arándanos", cat: "Frutas", kcal: 57, p: 0.7, f: 0.3, c: 14, fib: 2.4, sug: 10 },
  { n: "Frambuesas", cat: "Frutas", kcal: 52, p: 1.2, f: 0.7, c: 12, fib: 6.5, sug: 4.4 },
  { n: "Higos", cat: "Frutas", kcal: 74, p: 0.8, f: 0.3, c: 19, fib: 2.9, sug: 16 },
  { n: "Limón", cat: "Frutas", kcal: 29, p: 1.1, f: 0.3, c: 9, fib: 2.8, sug: 2.5 },
  { n: "Dátiles", cat: "Frutas", kcal: 282, p: 2.5, f: 0.4, c: 75, fib: 8, sug: 63 },
  { n: "Pasas", cat: "Frutas", kcal: 299, p: 3.1, f: 0.5, c: 79, fib: 3.7, sug: 59 },
  // ---------- Verduras y hortalizas ----------
  { n: "Tomate", cat: "Verduras", kcal: 18, p: 0.9, f: 0.2, c: 3.9, fib: 1.2, sug: 2.6 },
  { n: "Tomate cherry", cat: "Verduras", kcal: 18, p: 0.9, f: 0.2, c: 3.9, fib: 1.2, sug: 2.6 },
  { n: "Lechuga", cat: "Verduras", kcal: 15, p: 1.4, f: 0.2, c: 2.9, fib: 1.3, sug: 0.8 },
  { n: "Canónigos", cat: "Verduras", kcal: 21, p: 2, f: 0.4, c: 3.6, fib: 1.5, sug: 0.7 },
  { n: "Rúcula", cat: "Verduras", kcal: 25, p: 2.6, f: 0.7, c: 3.7, fib: 1.6, sug: 2 },
  { n: "Zanahoria", cat: "Verduras", kcal: 41, p: 0.9, f: 0.2, c: 10, fib: 2.8, sug: 4.7 },
  { n: "Brócoli", cat: "Verduras", kcal: 34, p: 2.8, f: 0.4, c: 7, fib: 2.6, sug: 1.7 },
  { n: "Espinacas", cat: "Verduras", kcal: 23, p: 2.9, f: 0.4, c: 3.6, fib: 2.2, sug: 0.4 },
  { n: "Acelgas", cat: "Verduras", kcal: 19, p: 1.8, f: 0.2, c: 3.7, fib: 1.6, sug: 1.1 },
  { n: "Calabacín", cat: "Verduras", kcal: 17, p: 1.2, f: 0.3, c: 3.1, fib: 1, sug: 2.5 },
  { n: "Calabaza", cat: "Verduras", kcal: 26, p: 1, f: 0.1, c: 6.5, fib: 0.5, sug: 2.8 },
  { n: "Pimiento rojo", cat: "Verduras", kcal: 31, p: 1, f: 0.3, c: 6, fib: 2.1, sug: 4.2 },
  { n: "Pimiento verde", cat: "Verduras", kcal: 20, p: 0.9, f: 0.2, c: 4.6, fib: 1.7, sug: 2.4 },
  { n: "Cebolla", cat: "Verduras", kcal: 40, p: 1.1, f: 0.1, c: 9.3, fib: 1.7, sug: 4.2 },
  { n: "Puerro", cat: "Verduras", kcal: 61, p: 1.5, f: 0.3, c: 14, fib: 1.8, sug: 3.9 },
  { n: "Ajo", cat: "Verduras", kcal: 149, p: 6.4, f: 0.5, c: 33, fib: 2.1, sug: 1 },
  { n: "Pepino", cat: "Verduras", kcal: 15, p: 0.7, f: 0.1, c: 3.6, fib: 0.5, sug: 1.7 },
  { n: "Coliflor", cat: "Verduras", kcal: 25, p: 1.9, f: 0.3, c: 5, fib: 2, sug: 1.9 },
  { n: "Col rizada (kale)", cat: "Verduras", kcal: 49, p: 4.3, f: 0.9, c: 9, fib: 3.6, sug: 2.3 },
  { n: "Repollo", cat: "Verduras", kcal: 25, p: 1.3, f: 0.1, c: 5.8, fib: 2.5, sug: 3.2 },
  { n: "Coles de Bruselas", cat: "Verduras", kcal: 43, p: 3.4, f: 0.3, c: 9, fib: 3.8, sug: 2.2 },
  { n: "Berenjena", cat: "Verduras", kcal: 25, p: 1, f: 0.2, c: 6, fib: 3, sug: 3.5 },
  { n: "Judías verdes", cat: "Verduras", kcal: 31, p: 1.8, f: 0.2, c: 7, fib: 2.7, sug: 3.3 },
  { n: "Espárragos verdes", cat: "Verduras", kcal: 20, p: 2.2, f: 0.1, c: 3.9, fib: 2.1, sug: 1.9 },
  { n: "Alcachofa", cat: "Verduras", kcal: 47, p: 3.3, f: 0.2, c: 11, fib: 5.4, sug: 1 },
  { n: "Champiñones", cat: "Verduras", kcal: 22, p: 3.1, f: 0.3, c: 3.3, fib: 1, sug: 2 },
  { n: "Setas", cat: "Verduras", kcal: 24, p: 2.5, f: 0.3, c: 4, fib: 1.9, sug: 1.5 },
  { n: "Patata cocida", cat: "Verduras", kcal: 87, p: 1.9, f: 0.1, c: 20, fib: 1.8, sug: 0.9 },
  { n: "Patata asada", cat: "Verduras", kcal: 93, p: 2.5, f: 0.1, c: 21, fib: 2.2, sug: 1.2 },
  { n: "Boniato asado", cat: "Verduras", kcal: 90, p: 2, f: 0.2, c: 21, fib: 3.3, sug: 6.5 },
  { n: "Remolacha", cat: "Verduras", kcal: 43, p: 1.6, f: 0.2, c: 10, fib: 2.8, sug: 7 },
  { n: "Maíz dulce", cat: "Verduras", kcal: 86, p: 3.3, f: 1.4, c: 19, fib: 2.7, sug: 6.3 },
  // ---------- Carnes y aves ----------
  { n: "Pechuga de pollo", cat: "Carnes", kcal: 165, p: 31, f: 3.6, c: 0, fib: 0, sug: 0 },
  { n: "Muslo de pollo sin piel", cat: "Carnes", kcal: 175, p: 24, f: 8, c: 0, fib: 0, sug: 0 },
  { n: "Pechuga de pavo", cat: "Carnes", kcal: 135, p: 30, f: 1, c: 0, fib: 0, sug: 0 },
  { n: "Ternera magra", cat: "Carnes", kcal: 187, p: 26, f: 8.5, c: 0, fib: 0, sug: 0 },
  { n: "Solomillo de ternera", cat: "Carnes", kcal: 158, p: 22, f: 7.5, c: 0, fib: 0, sug: 0 },
  { n: "Lomo de cerdo", cat: "Carnes", kcal: 143, p: 21, f: 6.2, c: 0, fib: 0, sug: 0 },
  { n: "Solomillo de cerdo", cat: "Carnes", kcal: 130, p: 22, f: 4.5, c: 0, fib: 0, sug: 0 },
  { n: "Conejo", cat: "Carnes", kcal: 136, p: 21, f: 5.5, c: 0, fib: 0, sug: 0 },
  { n: "Jamón serrano", cat: "Carnes", kcal: 195, p: 31, f: 7.5, c: 0.1, fib: 0, sug: 0 },
  { n: "Jamón cocido", cat: "Carnes", kcal: 110, p: 18, f: 3.5, c: 1.5, fib: 0, sug: 1 },
  { n: "Fiambre de pavo", cat: "Carnes", kcal: 100, p: 17, f: 2.5, c: 2, fib: 0, sug: 1 },
  { n: "Carne picada de pollo/pavo", cat: "Carnes", kcal: 145, p: 20, f: 7, c: 0, fib: 0, sug: 0 },
  { n: "Carne picada mixta", cat: "Carnes", kcal: 240, p: 18, f: 18, c: 0, fib: 0, sug: 0 },
  { n: "Hamburguesa de pollo", cat: "Carnes", kcal: 160, p: 19, f: 9, c: 1, fib: 0, sug: 0 },
  { n: "Chorizo", cat: "Carnes", kcal: 455, p: 24, f: 38, c: 2, fib: 0, sug: 0 },
  // ---------- Pescados y mariscos ----------
  { n: "Salmón", cat: "Pescados", kcal: 208, p: 20, f: 13, c: 0, fib: 0, sug: 0 },
  { n: "Salmón ahumado", cat: "Pescados", kcal: 117, p: 18, f: 4.3, c: 0, fib: 0, sug: 0 },
  { n: "Atún al natural (lata)", cat: "Pescados", kcal: 116, p: 26, f: 1, c: 0, fib: 0, sug: 0 },
  { n: "Atún en aceite escurrido", cat: "Pescados", kcal: 190, p: 27, f: 9, c: 0, fib: 0, sug: 0 },
  { n: "Atún fresco", cat: "Pescados", kcal: 144, p: 23, f: 5, c: 0, fib: 0, sug: 0 },
  { n: "Merluza", cat: "Pescados", kcal: 86, p: 17, f: 1.8, c: 0, fib: 0, sug: 0 },
  { n: "Dorada", cat: "Pescados", kcal: 100, p: 19, f: 2.5, c: 0, fib: 0, sug: 0 },
  { n: "Lubina", cat: "Pescados", kcal: 97, p: 18, f: 2.5, c: 0, fib: 0, sug: 0 },
  { n: "Rape", cat: "Pescados", kcal: 76, p: 17, f: 0.8, c: 0, fib: 0, sug: 0 },
  { n: "Lenguado", cat: "Pescados", kcal: 86, p: 17, f: 1.5, c: 0, fib: 0, sug: 0 },
  { n: "Gambas", cat: "Pescados", kcal: 99, p: 24, f: 0.3, c: 0.2, fib: 0, sug: 0 },
  { n: "Mejillones", cat: "Pescados", kcal: 86, p: 12, f: 2.2, c: 3.7, fib: 0, sug: 0 },
  { n: "Calamares", cat: "Pescados", kcal: 92, p: 16, f: 1.4, c: 3.1, fib: 0, sug: 0 },
  { n: "Sepia", cat: "Pescados", kcal: 79, p: 16, f: 0.7, c: 0.8, fib: 0, sug: 0 },
  { n: "Pulpo", cat: "Pescados", kcal: 82, p: 15, f: 1, c: 2.2, fib: 0, sug: 0 },
  { n: "Bacalao", cat: "Pescados", kcal: 82, p: 18, f: 0.7, c: 0, fib: 0, sug: 0 },
  { n: "Sardinas", cat: "Pescados", kcal: 208, p: 25, f: 11, c: 0, fib: 0, sug: 0 },
  { n: "Boquerones", cat: "Pescados", kcal: 131, p: 20, f: 5, c: 0, fib: 0, sug: 0 },
  { n: "Caballa", cat: "Pescados", kcal: 205, p: 19, f: 14, c: 0, fib: 0, sug: 0 },
  { n: "Trucha", cat: "Pescados", kcal: 119, p: 20, f: 3.5, c: 0, fib: 0, sug: 0 },
  { n: "Surimi (palitos de cangrejo)", cat: "Pescados", kcal: 99, p: 8, f: 0.9, c: 15, fib: 0, sug: 5 },
  // ---------- Huevos y lácteos ----------
  { n: "Huevo", cat: "Lácteos", kcal: 155, p: 13, f: 11, c: 1.1, fib: 0, sug: 1.1 },
  { n: "Clara de huevo", cat: "Lácteos", kcal: 52, p: 11, f: 0.2, c: 0.7, fib: 0, sug: 0.7 },
  { n: "Leche desnatada", cat: "Lácteos", kcal: 34, p: 3.4, f: 0.1, c: 5, fib: 0, sug: 5 },
  { n: "Leche semidesnatada", cat: "Lácteos", kcal: 46, p: 3.2, f: 1.6, c: 4.8, fib: 0, sug: 4.8 },
  { n: "Leche entera", cat: "Lácteos", kcal: 62, p: 3.1, f: 3.5, c: 4.7, fib: 0, sug: 4.7 },
  { n: "Bebida de avena", cat: "Lácteos", kcal: 42, p: 0.3, f: 1.1, c: 7.4, fib: 0.8, sug: 4 },
  { n: "Bebida de soja", cat: "Lácteos", kcal: 39, p: 3, f: 1.8, c: 2.5, fib: 0.5, sug: 2.5 },
  { n: "Bebida de almendras", cat: "Lácteos", kcal: 24, p: 0.5, f: 1.1, c: 3, fib: 0.4, sug: 3 },
  { n: "Yogur natural", cat: "Lácteos", kcal: 59, p: 3.8, f: 3.3, c: 4.7, fib: 0, sug: 4.7 },
  { n: "Yogur griego natural", cat: "Lácteos", kcal: 97, p: 9, f: 5, c: 3.9, fib: 0, sug: 3.9 },
  { n: "Yogur proteico (skyr)", cat: "Lácteos", kcal: 63, p: 11, f: 0.2, c: 4, fib: 0, sug: 3.5 },
  { n: "Kéfir", cat: "Lácteos", kcal: 55, p: 3.3, f: 3, c: 4, fib: 0, sug: 4 },
  { n: "Queso fresco batido 0%", cat: "Lácteos", kcal: 47, p: 8, f: 0.2, c: 4, fib: 0, sug: 4 },
  { n: "Queso fresco tipo Burgos", cat: "Lácteos", kcal: 174, p: 12, f: 13, c: 2.5, fib: 0, sug: 2.5 },
  { n: "Queso cottage", cat: "Lácteos", kcal: 98, p: 11, f: 4.3, c: 3.4, fib: 0, sug: 2.7 },
  { n: "Mozzarella fresca", cat: "Lácteos", kcal: 280, p: 18, f: 22, c: 2.2, fib: 0, sug: 1 },
  { n: "Queso feta", cat: "Lácteos", kcal: 264, p: 14, f: 21, c: 4.1, fib: 0, sug: 4.1 },
  { n: "Queso curado", cat: "Lácteos", kcal: 402, p: 25, f: 33, c: 1.3, fib: 0, sug: 0.5 },
  { n: "Queso parmesano", cat: "Lácteos", kcal: 431, p: 38, f: 29, c: 4.1, fib: 0, sug: 0.9 },
  { n: "Requesón", cat: "Lácteos", kcal: 98, p: 11, f: 4.3, c: 3.4, fib: 0, sug: 2.7 },
  // ---------- Cereales y derivados ----------
  { n: "Arroz blanco cocido", cat: "Cereales", kcal: 130, p: 2.7, f: 0.3, c: 28, fib: 0.4, sug: 0.1 },
  { n: "Arroz integral cocido", cat: "Cereales", kcal: 111, p: 2.6, f: 0.9, c: 23, fib: 1.8, sug: 0.4 },
  { n: "Arroz basmati cocido", cat: "Cereales", kcal: 121, p: 2.5, f: 0.4, c: 25, fib: 0.6, sug: 0.1 },
  { n: "Pasta cocida", cat: "Cereales", kcal: 131, p: 5, f: 1.1, c: 25, fib: 1.8, sug: 0.6 },
  { n: "Pasta integral cocida", cat: "Cereales", kcal: 124, p: 5.3, f: 1.1, c: 23, fib: 3.9, sug: 0.8 },
  { n: "Fideos de arroz cocidos", cat: "Cereales", kcal: 109, p: 0.9, f: 0.2, c: 25, fib: 0.9, sug: 0 },
  { n: "Pan integral", cat: "Cereales", kcal: 247, p: 13, f: 3.4, c: 41, fib: 7, sug: 4.3 },
  { n: "Pan blanco", cat: "Cereales", kcal: 265, p: 9, f: 3.2, c: 49, fib: 2.7, sug: 5 },
  { n: "Pan de centeno", cat: "Cereales", kcal: 259, p: 8.5, f: 3.3, c: 48, fib: 5.8, sug: 3.9 },
  { n: "Pan de pita integral", cat: "Cereales", kcal: 262, p: 9.8, f: 2.6, c: 50, fib: 6.1, sug: 1.8 },
  { n: "Tortilla de trigo (wrap)", cat: "Cereales", kcal: 300, p: 8, f: 7.5, c: 49, fib: 3, sug: 3 },
  { n: "Avena en copos", cat: "Cereales", kcal: 389, p: 17, f: 6.9, c: 66, fib: 10.6, sug: 1 },
  { n: "Muesli sin azúcar", cat: "Cereales", kcal: 367, p: 10, f: 6, c: 66, fib: 8, sug: 16 },
  { n: "Quinoa cocida", cat: "Cereales", kcal: 120, p: 4.4, f: 1.9, c: 21, fib: 2.8, sug: 0.9 },
  { n: "Cuscús cocido", cat: "Cereales", kcal: 112, p: 3.8, f: 0.2, c: 23, fib: 1.4, sug: 0.1 },
  { n: "Bulgur cocido", cat: "Cereales", kcal: 83, p: 3.1, f: 0.2, c: 19, fib: 4.5, sug: 0.1 },
  { n: "Tortitas de arroz", cat: "Cereales", kcal: 387, p: 8.2, f: 2.8, c: 81, fib: 4.2, sug: 0.9 },
  { n: "Tortitas de maíz", cat: "Cereales", kcal: 383, p: 8, f: 2.2, c: 82, fib: 3.2, sug: 0.7 },
  { n: "Harina de avena", cat: "Cereales", kcal: 389, p: 17, f: 6.9, c: 66, fib: 10, sug: 1 },
  { n: "Pan tostado integral (biscote)", cat: "Cereales", kcal: 388, p: 13, f: 5, c: 70, fib: 6, sug: 5 },
  // ---------- Legumbres y proteína vegetal ----------
  { n: "Lentejas cocidas", cat: "Legumbres", kcal: 116, p: 9, f: 0.4, c: 20, fib: 7.9, sug: 1.8 },
  { n: "Garbanzos cocidos", cat: "Legumbres", kcal: 164, p: 8.9, f: 2.6, c: 27, fib: 7.6, sug: 4.8 },
  { n: "Alubias cocidas", cat: "Legumbres", kcal: 127, p: 8.7, f: 0.5, c: 23, fib: 6.4, sug: 0.3 },
  { n: "Guisantes", cat: "Legumbres", kcal: 81, p: 5.4, f: 0.4, c: 14, fib: 5.7, sug: 5.7 },
  { n: "Habas cocidas", cat: "Legumbres", kcal: 110, p: 7.6, f: 0.4, c: 19, fib: 5.4, sug: 1.8 },
  { n: "Tofu", cat: "Legumbres", kcal: 76, p: 8, f: 4.8, c: 1.9, fib: 0.3, sug: 0.6 },
  { n: "Tofu firme", cat: "Legumbres", kcal: 144, p: 15, f: 8.7, c: 2.8, fib: 2.3, sug: 0.6 },
  { n: "Tempeh", cat: "Legumbres", kcal: 192, p: 20, f: 11, c: 7.6, fib: 4.8, sug: 0 },
  { n: "Seitán", cat: "Legumbres", kcal: 141, p: 25, f: 2, c: 6, fib: 1, sug: 0 },
  { n: "Soja texturizada", cat: "Legumbres", kcal: 340, p: 50, f: 1.2, c: 30, fib: 17, sug: 13 },
  { n: "Edamame", cat: "Legumbres", kcal: 121, p: 11, f: 5.2, c: 9, fib: 5.2, sug: 2.2 },
  { n: "Hummus", cat: "Legumbres", kcal: 166, p: 7.9, f: 9.6, c: 14, fib: 6, sug: 0.4 },
  // ---------- Frutos secos, semillas y grasas ----------
  { n: "Almendras", cat: "Otros", kcal: 579, p: 21, f: 50, c: 22, fib: 12.5, sug: 4.4 },
  { n: "Nueces", cat: "Otros", kcal: 654, p: 15, f: 65, c: 14, fib: 6.7, sug: 2.6 },
  { n: "Anacardos", cat: "Otros", kcal: 553, p: 18, f: 44, c: 30, fib: 3.3, sug: 5.9 },
  { n: "Avellanas", cat: "Otros", kcal: 628, p: 15, f: 61, c: 17, fib: 9.7, sug: 4.3 },
  { n: "Pistachos", cat: "Otros", kcal: 560, p: 20, f: 45, c: 27, fib: 10.6, sug: 7.7 },
  { n: "Cacahuetes", cat: "Otros", kcal: 567, p: 26, f: 49, c: 16, fib: 8.5, sug: 4.7 },
  { n: "Crema de cacahuete", cat: "Otros", kcal: 588, p: 25, f: 50, c: 20, fib: 6, sug: 9 },
  { n: "Crema de almendras", cat: "Otros", kcal: 614, p: 21, f: 56, c: 19, fib: 10, sug: 4.4 },
  { n: "Semillas de chía", cat: "Otros", kcal: 486, p: 17, f: 31, c: 42, fib: 34, sug: 0 },
  { n: "Semillas de lino", cat: "Otros", kcal: 534, p: 18, f: 42, c: 29, fib: 27, sug: 1.5 },
  { n: "Pipas de calabaza", cat: "Otros", kcal: 559, p: 30, f: 49, c: 11, fib: 6, sug: 1.4 },
  { n: "Pipas de girasol", cat: "Otros", kcal: 584, p: 21, f: 51, c: 20, fib: 8.6, sug: 2.6 },
  { n: "Aceite de oliva", cat: "Otros", kcal: 884, p: 0, f: 100, c: 0, fib: 0, sug: 0 },
  { n: "Aceitunas", cat: "Otros", kcal: 115, p: 0.8, f: 11, c: 6, fib: 3.2, sug: 0 },
  { n: "Mantequilla", cat: "Otros", kcal: 717, p: 0.9, f: 81, c: 0.1, fib: 0, sug: 0.1 },
  // ---------- Otros ----------
  { n: "Chocolate negro 85%", cat: "Otros", kcal: 584, p: 9.7, f: 46, c: 24, fib: 12, sug: 15 },
  { n: "Cacao puro en polvo", cat: "Otros", kcal: 228, p: 20, f: 14, c: 58, fib: 33, sug: 1.8 },
  { n: "Miel", cat: "Otros", kcal: 304, p: 0.3, f: 0, c: 82, fib: 0.2, sug: 82 },
  { n: "Mermelada sin azúcar", cat: "Otros", kcal: 45, p: 0.4, f: 0.1, c: 10, fib: 1, sug: 8 },
  { n: "Proteína whey (polvo)", cat: "Otros", kcal: 380, p: 78, f: 6, c: 6, fib: 0, sug: 4 },
  { n: "Proteína vegetal (polvo)", cat: "Otros", kcal: 370, p: 72, f: 6, c: 8, fib: 3, sug: 1 },
  { n: "Gazpacho envasado", cat: "Otros", kcal: 42, p: 0.8, f: 2.6, c: 3.6, fib: 0.9, sug: 3 },
  { n: "Salsa de tomate", cat: "Otros", kcal: 74, p: 1.5, f: 3.5, c: 9, fib: 1.5, sug: 7 },
  { n: "Palomitas caseras (sin freír)", cat: "Otros", kcal: 387, p: 12, f: 4.5, c: 78, fib: 15, sug: 0.9 },
];

// ============================================================
// RECETAS — por ración. tags de dieta: veg (vegetariana), vgn (vegana),
// sg (sin gluten), sl (sin lactosa). meal: desayuno | comida | cena | snack
// budget: 1 barato · 2 medio · 3 caro | ing: [nombre, cantidad, categoría]
// ============================================================

const RECIPE_DB = [
  // ==================== DESAYUNOS (16) ====================
  {
    id: "d1", name: "Porridge de avena con plátano y canela", meal: "desayuno", emoji: "🥣",
    time: 10, kcal: 380, p: 14, f: 9, c: 60, tags: ["veg"], budget: 1,
    ing: [["Avena en copos", "60 g", "Cereales"], ["Leche semidesnatada", "250 ml", "Lácteos"], ["Plátano", "1 unidad", "Frutas"], ["Canela", "1 pizca", "Otros"], ["Miel", "1 cucharadita", "Otros"]],
    steps: ["Calienta la leche en un cazo a fuego medio.", "Añade la avena y cocina 5 minutos removiendo.", "Sirve en un bol y corona con el plátano en rodajas.", "Termina con canela y un hilo de miel."]
  },
  {
    id: "d2", name: "Tostadas integrales con aguacate y huevo", meal: "desayuno", emoji: "🥑",
    time: 10, kcal: 420, p: 18, f: 22, c: 38, tags: ["veg", "sl"], budget: 2,
    ing: [["Pan integral", "2 rebanadas", "Cereales"], ["Aguacate", "1/2 unidad", "Frutas"], ["Huevo", "2 unidades", "Lácteos"], ["Aceite de oliva", "1 cucharadita", "Otros"], ["Tomate", "1/2 unidad", "Verduras"]],
    steps: ["Tuesta el pan integral.", "Machaca el aguacate con una pizca de sal y extiéndelo.", "Cocina los huevos a la plancha con el aceite.", "Coloca los huevos sobre las tostadas y añade tomate en dados."]
  },
  {
    id: "d3", name: "Yogur griego con frutos rojos y nueces", meal: "desayuno", emoji: "🫐",
    time: 5, kcal: 320, p: 16, f: 16, c: 28, tags: ["veg", "sg"], budget: 2,
    ing: [["Yogur griego natural", "200 g", "Lácteos"], ["Arándanos", "80 g", "Frutas"], ["Fresas", "80 g", "Frutas"], ["Nueces", "20 g", "Otros"], ["Miel", "1 cucharadita", "Otros"]],
    steps: ["Vierte el yogur en un bol.", "Añade los arándanos y las fresas troceadas.", "Reparte las nueces por encima y endulza con miel."]
  },
  {
    id: "d4", name: "Tortilla de claras con espinacas y pan", meal: "desayuno", emoji: "🍳",
    time: 12, kcal: 350, p: 28, f: 10, c: 36, tags: ["veg", "sl"], budget: 1,
    ing: [["Clara de huevo", "4 unidades", "Lácteos"], ["Huevo", "1 unidad", "Lácteos"], ["Espinacas", "60 g", "Verduras"], ["Pan integral", "2 rebanadas", "Cereales"], ["Aceite de oliva", "1 cucharadita", "Otros"]],
    steps: ["Saltea las espinacas 2 minutos en la sartén.", "Bate las claras con el huevo y viértelo sobre las espinacas.", "Cuaja la tortilla por ambos lados.", "Sirve con el pan tostado."]
  },
  {
    id: "d5", name: "Smoothie bowl de plátano y frutos rojos", meal: "desayuno", emoji: "🥤",
    time: 7, kcal: 340, p: 10, f: 8, c: 58, tags: ["veg", "vgn", "sl"], budget: 1,
    ing: [["Plátano", "1 unidad", "Frutas"], ["Avena en copos", "40 g", "Cereales"], ["Fresas", "100 g", "Frutas"], ["Bebida de avena", "150 ml", "Lácteos"], ["Almendras", "15 g", "Otros"]],
    steps: ["Tritura el plátano, las fresas, la avena y la bebida vegetal.", "Vierte en un bol.", "Decora con las almendras laminadas y fruta fresca."]
  },
  {
    id: "d6", name: "Avena nocturna con manzana y canela", meal: "desayuno", emoji: "🍏",
    time: 5, kcal: 330, p: 12, f: 7, c: 55, tags: ["veg", "vgn", "sl"], budget: 1,
    ing: [["Avena en copos", "50 g", "Cereales"], ["Bebida de avena", "200 ml", "Lácteos"], ["Manzana", "1 unidad", "Frutas"], ["Canela", "1 pizca", "Otros"]],
    steps: ["Mezcla la avena con la bebida vegetal la noche anterior.", "Por la mañana añade la manzana rallada y la canela."]
  },
  {
    id: "d7", name: "Tostada de pavo, tomate y queso fresco", meal: "desayuno", emoji: "🥪",
    time: 8, kcal: 310, p: 24, f: 8, c: 36, tags: [], budget: 1,
    ing: [["Pan integral", "2 rebanadas", "Cereales"], ["Fiambre de pavo", "60 g", "Carnes"], ["Queso fresco tipo Burgos", "50 g", "Lácteos"], ["Tomate", "1/2 unidad", "Verduras"], ["Aceite de oliva", "1 cucharadita", "Otros"]],
    steps: ["Tuesta el pan y frota el tomate por encima.", "Añade un hilo de aceite.", "Monta con el pavo y el queso fresco en láminas."]
  },
  {
    id: "d8", name: "Pudding de chía con mango", meal: "desayuno", emoji: "🥭",
    time: 5, kcal: 310, p: 9, f: 13, c: 40, tags: ["veg", "vgn", "sg", "sl"], budget: 2,
    ing: [["Semillas de chía", "30 g", "Otros"], ["Bebida de soja", "200 ml", "Lácteos"], ["Mango", "1/2 unidad", "Frutas"], ["Miel", "1 cucharadita", "Otros"]],
    steps: ["Mezcla la chía con la bebida vegetal y deja reposar toda la noche en la nevera.", "Por la mañana remueve y corona con el mango en dados."]
  },
  {
    id: "d9", name: "Tortitas de avena y plátano", meal: "desayuno", emoji: "🥞",
    time: 15, kcal: 390, p: 20, f: 11, c: 52, tags: ["veg"], budget: 1,
    ing: [["Harina de avena", "50 g", "Cereales"], ["Plátano", "1 unidad", "Frutas"], ["Huevo", "2 unidades", "Lácteos"], ["Yogur natural", "60 g", "Lácteos"], ["Aceite de oliva", "1 cucharadita", "Otros"]],
    steps: ["Tritura el plátano con los huevos y la harina de avena.", "Cocina las tortitas en sartén antiadherente 2 minutos por lado.", "Sirve con el yogur por encima."]
  },
  {
    id: "d10", name: "Bol de skyr con granola y kiwi", meal: "desayuno", emoji: "🥝",
    time: 5, kcal: 330, p: 26, f: 8, c: 38, tags: ["veg"], budget: 2,
    ing: [["Yogur proteico (skyr)", "250 g", "Lácteos"], ["Muesli sin azúcar", "35 g", "Cereales"], ["Kiwi", "1 unidad", "Frutas"], ["Miel", "1 cucharadita", "Otros"]],
    steps: ["Sirve el skyr en un bol.", "Añade el muesli y el kiwi en rodajas.", "Endulza con un poco de miel si lo necesitas."]
  },
  {
    id: "d11", name: "Revuelto de champiñones con tostada", meal: "desayuno", emoji: "🍄",
    time: 12, kcal: 320, p: 21, f: 15, c: 26, tags: ["veg", "sl"], budget: 1,
    ing: [["Huevo", "2 unidades", "Lácteos"], ["Champiñones", "100 g", "Verduras"], ["Pan de centeno", "1 rebanada", "Cereales"], ["Aceite de oliva", "1 cucharadita", "Otros"], ["Ajo", "1 diente", "Verduras"]],
    steps: ["Saltea el ajo picado y los champiñones laminados 5 minutos.", "Añade los huevos batidos y remueve hasta cuajar.", "Sirve sobre la tostada de centeno."]
  },
  {
    id: "d12", name: "Batido verde de espinacas, piña y avena", meal: "desayuno", emoji: "🥬",
    time: 5, kcal: 280, p: 8, f: 5, c: 52, tags: ["veg", "vgn", "sl"], budget: 1,
    ing: [["Espinacas", "40 g", "Verduras"], ["Piña", "150 g", "Frutas"], ["Plátano", "1/2 unidad", "Frutas"], ["Avena en copos", "25 g", "Cereales"], ["Bebida de almendras", "200 ml", "Lácteos"]],
    steps: ["Pon todos los ingredientes en la batidora.", "Tritura hasta que quede fino y sirve frío."]
  },
  {
    id: "d13", name: "Tostada de salmón ahumado y queso batido", meal: "desayuno", emoji: "🐟",
    time: 7, kcal: 330, p: 25, f: 10, c: 34, tags: [], budget: 3,
    ing: [["Pan de centeno", "2 rebanadas", "Cereales"], ["Salmón ahumado", "60 g", "Pescados"], ["Queso fresco batido 0%", "60 g", "Lácteos"], ["Pepino", "1/4 unidad", "Verduras"], ["Limón", "1/4 unidad", "Frutas"]],
    steps: ["Tuesta el pan y unta el queso batido.", "Coloca el salmón ahumado y el pepino en rodajas finas.", "Termina con unas gotas de limón y pimienta."]
  },
  {
    id: "d14", name: "Gachas de avena con cacao y frambuesas", meal: "desayuno", emoji: "🍫",
    time: 10, kcal: 360, p: 15, f: 10, c: 52, tags: ["veg", "vgn", "sl"], budget: 2,
    ing: [["Avena en copos", "55 g", "Cereales"], ["Bebida de soja", "250 ml", "Lácteos"], ["Cacao puro en polvo", "10 g", "Otros"], ["Frambuesas", "80 g", "Frutas"], ["Crema de almendras", "10 g", "Otros"]],
    steps: ["Cocina la avena con la bebida de soja y el cacao 5 minutos.", "Sirve con las frambuesas y la crema de almendras por encima."]
  },
  {
    id: "d15", name: "Sándwich integral de tortilla francesa", meal: "desayuno", emoji: "🥚",
    time: 10, kcal: 400, p: 24, f: 16, c: 40, tags: ["veg", "sl"], budget: 1,
    ing: [["Pan integral", "2 rebanadas", "Cereales"], ["Huevo", "2 unidades", "Lácteos"], ["Tomate", "1/2 unidad", "Verduras"], ["Rúcula", "20 g", "Verduras"], ["Aceite de oliva", "1 cucharadita", "Otros"]],
    steps: ["Haz una tortilla francesa jugosa con los huevos.", "Monta el sándwich con tomate en rodajas y rúcula.", "Tuesta ligeramente si te gusta caliente."]
  },
  {
    id: "d16", name: "Bol proteico de queso batido, higos y pistachos", meal: "desayuno", emoji: "🫐",
    time: 4, kcal: 300, p: 24, f: 11, c: 27, tags: ["veg", "sg"], budget: 2,
    ing: [["Queso fresco batido 0%", "250 g", "Lácteos"], ["Higos", "2 unidades", "Frutas"], ["Pistachos", "20 g", "Otros"], ["Canela", "1 pizca", "Otros"]],
    steps: ["Sirve el queso batido en un bol.", "Añade los higos en cuartos y los pistachos pelados.", "Espolvorea canela al gusto."]
  },

  // ==================== COMIDAS (24) ====================
  {
    id: "c1", name: "Pollo a la plancha con arroz y brócoli", meal: "comida", emoji: "🍗",
    time: 25, kcal: 520, p: 45, f: 10, c: 58, tags: ["sg", "sl"], budget: 2,
    ing: [["Pechuga de pollo", "180 g", "Carnes"], ["Arroz blanco cocido", "180 g", "Cereales"], ["Brócoli", "150 g", "Verduras"], ["Aceite de oliva", "1 cucharada", "Otros"], ["Limón", "1/2 unidad", "Frutas"]],
    steps: ["Cuece el arroz según las instrucciones del paquete.", "Cocina el brócoli al vapor 6-8 minutos.", "Haz la pechuga a la plancha con el aceite, salpimentada.", "Sirve todo junto con un chorrito de limón."]
  },
  {
    id: "c2", name: "Lentejas estofadas con verduras", meal: "comida", emoji: "🍲",
    time: 40, kcal: 460, p: 24, f: 8, c: 70, tags: ["veg", "vgn", "sg", "sl"], budget: 1,
    ing: [["Lentejas cocidas", "250 g", "Legumbres"], ["Zanahoria", "1 unidad", "Verduras"], ["Cebolla", "1/2 unidad", "Verduras"], ["Pimiento rojo", "1/2 unidad", "Verduras"], ["Patata cocida", "1 unidad", "Verduras"], ["Aceite de oliva", "1 cucharada", "Otros"], ["Pimentón", "1 cucharadita", "Otros"]],
    steps: ["Sofríe la cebolla, la zanahoria y el pimiento picados.", "Añade el pimentón y remueve 30 segundos.", "Incorpora las lentejas, la patata en dados y agua hasta cubrir.", "Cocina 20 minutos a fuego suave y rectifica de sal."]
  },
  {
    id: "c3", name: "Salmón al horno con boniato y espárragos", meal: "comida", emoji: "🐟",
    time: 30, kcal: 540, p: 34, f: 24, c: 42, tags: ["sg", "sl"], budget: 3,
    ing: [["Salmón", "160 g", "Pescados"], ["Boniato asado", "200 g", "Verduras"], ["Espárragos verdes", "100 g", "Verduras"], ["Aceite de oliva", "1 cucharada", "Otros"], ["Limón", "1/2 unidad", "Frutas"]],
    steps: ["Precalienta el horno a 200 °C.", "Asa el boniato en dados 20 minutos.", "Añade el salmón y los espárragos y hornea 12 minutos más.", "Aliña con aceite, limón y sal."]
  },
  {
    id: "c4", name: "Ensalada de quinoa, garbanzos y aguacate", meal: "comida", emoji: "🥗",
    time: 20, kcal: 480, p: 18, f: 20, c: 56, tags: ["veg", "vgn", "sg", "sl"], budget: 2,
    ing: [["Quinoa cocida", "150 g", "Cereales"], ["Garbanzos cocidos", "120 g", "Legumbres"], ["Aguacate", "1/2 unidad", "Frutas"], ["Tomate", "1 unidad", "Verduras"], ["Pepino", "1/2 unidad", "Verduras"], ["Aceite de oliva", "1 cucharada", "Otros"], ["Limón", "1/2 unidad", "Frutas"]],
    steps: ["Mezcla la quinoa con los garbanzos escurridos.", "Añade el tomate, el pepino y el aguacate en dados.", "Aliña con aceite, zumo de limón y sal."]
  },
  {
    id: "c5", name: "Pasta integral con atún y tomate", meal: "comida", emoji: "🍝",
    time: 20, kcal: 510, p: 32, f: 10, c: 72, tags: ["sl"], budget: 1,
    ing: [["Pasta integral cocida", "200 g", "Cereales"], ["Atún al natural (lata)", "2 latas", "Pescados"], ["Tomate", "2 unidades", "Verduras"], ["Cebolla", "1/2 unidad", "Verduras"], ["Aceite de oliva", "1 cucharada", "Otros"]],
    steps: ["Cuece la pasta al dente.", "Sofríe la cebolla y añade el tomate rallado 8 minutos.", "Incorpora el atún escurrido a la salsa.", "Mezcla con la pasta y sirve."]
  },
  {
    id: "c6", name: "Arroz salteado con pollo y verduras", meal: "comida", emoji: "🥘",
    time: 25, kcal: 530, p: 38, f: 12, c: 64, tags: ["sg", "sl"], budget: 2,
    ing: [["Pechuga de pollo", "150 g", "Carnes"], ["Arroz integral cocido", "180 g", "Cereales"], ["Zanahoria", "1 unidad", "Verduras"], ["Calabacín", "1/2 unidad", "Verduras"], ["Cebolla", "1/2 unidad", "Verduras"], ["Aceite de oliva", "1 cucharada", "Otros"], ["Salsa de soja sin gluten", "1 cucharada", "Otros"]],
    steps: ["Saltea el pollo en dados hasta dorarlo y resérvalo.", "Saltea las verduras cortadas finas 5 minutos.", "Añade el arroz cocido y el pollo.", "Termina con la salsa de soja y saltea 2 minutos."]
  },
  {
    id: "c7", name: "Garbanzos salteados con espinacas", meal: "comida", emoji: "🧆",
    time: 15, kcal: 430, p: 19, f: 14, c: 58, tags: ["veg", "vgn", "sg", "sl"], budget: 1,
    ing: [["Garbanzos cocidos", "250 g", "Legumbres"], ["Espinacas", "150 g", "Verduras"], ["Cebolla", "1/2 unidad", "Verduras"], ["Aceite de oliva", "1 cucharada", "Otros"], ["Pimentón", "1 cucharadita", "Otros"]],
    steps: ["Sofríe la cebolla picada hasta que esté transparente.", "Añade los garbanzos y el pimentón, saltea 5 minutos.", "Incorpora las espinacas hasta que se ablanden.", "Rectifica de sal y sirve."]
  },
  {
    id: "c8", name: "Bowl de pavo, cuscús y verduras", meal: "comida", emoji: "🍛",
    time: 20, kcal: 490, p: 40, f: 10, c: 60, tags: ["sl"], budget: 2,
    ing: [["Pechuga de pavo", "160 g", "Carnes"], ["Cuscús cocido", "180 g", "Cereales"], ["Calabacín", "1/2 unidad", "Verduras"], ["Pimiento rojo", "1/2 unidad", "Verduras"], ["Aceite de oliva", "1 cucharada", "Otros"]],
    steps: ["Hidrata el cuscús con agua caliente 5 minutos.", "Saltea el pavo en tiras hasta dorarlo.", "Saltea las verduras en dados 5 minutos.", "Monta el bowl y aliña con aceite."]
  },
  {
    id: "c9", name: "Alubias con verduras y huevo poché", meal: "comida", emoji: "🍳",
    time: 25, kcal: 470, p: 26, f: 14, c: 58, tags: ["veg", "sg", "sl"], budget: 1,
    ing: [["Alubias cocidas", "220 g", "Legumbres"], ["Tomate", "2 unidades", "Verduras"], ["Cebolla", "1/2 unidad", "Verduras"], ["Huevo", "1 unidad", "Lácteos"], ["Aceite de oliva", "1 cucharada", "Otros"]],
    steps: ["Sofríe la cebolla y el tomate rallado 8 minutos.", "Añade las alubias y cocina 5 minutos.", "Escalfa el huevo 3 minutos en agua hirviendo.", "Sirve las alubias con el huevo encima."]
  },
  {
    id: "c10", name: "Ternera salteada con pimientos y arroz", meal: "comida", emoji: "🥩",
    time: 25, kcal: 540, p: 38, f: 16, c: 56, tags: ["sg", "sl"], budget: 3,
    ing: [["Ternera magra", "150 g", "Carnes"], ["Arroz basmati cocido", "170 g", "Cereales"], ["Pimiento rojo", "1/2 unidad", "Verduras"], ["Pimiento verde", "1/2 unidad", "Verduras"], ["Cebolla", "1/2 unidad", "Verduras"], ["Aceite de oliva", "1 cucharada", "Otros"], ["Salsa de soja sin gluten", "1 cucharada", "Otros"]],
    steps: ["Corta la ternera en tiras y saltéala a fuego fuerte 2 minutos; resérvala.", "Saltea los pimientos y la cebolla en juliana 6 minutos.", "Devuelve la carne, añade la soja y saltea 1 minuto.", "Sirve con el arroz basmati."]
  },
  {
    id: "c11", name: "Paella ligera de pollo y verduras", meal: "comida", emoji: "🥘",
    time: 45, kcal: 520, p: 34, f: 12, c: 66, tags: ["sg", "sl"], budget: 2,
    ing: [["Pechuga de pollo", "140 g", "Carnes"], ["Arroz blanco cocido", "180 g", "Cereales"], ["Judías verdes", "80 g", "Verduras"], ["Pimiento rojo", "1/2 unidad", "Verduras"], ["Tomate", "1 unidad", "Verduras"], ["Aceite de oliva", "1 cucharada", "Otros"], ["Azafrán o colorante", "1 pizca", "Otros"]],
    steps: ["Dora el pollo troceado en la paella con el aceite.", "Añade las judías, el pimiento y el tomate rallado; sofríe 5 minutos.", "Incorpora el arroz, el azafrán y el doble de agua caliente.", "Cocina 18 minutos sin remover y deja reposar 5."]
  },
  {
    id: "c12", name: "Espaguetis con boloñesa de pavo", meal: "comida", emoji: "🍝",
    time: 30, kcal: 520, p: 36, f: 12, c: 66, tags: ["sl"], budget: 2,
    ing: [["Pasta integral cocida", "200 g", "Cereales"], ["Carne picada de pollo/pavo", "130 g", "Carnes"], ["Tomate", "2 unidades", "Verduras"], ["Zanahoria", "1/2 unidad", "Verduras"], ["Cebolla", "1/2 unidad", "Verduras"], ["Aceite de oliva", "1 cucharada", "Otros"]],
    steps: ["Sofríe la cebolla y la zanahoria ralladas 5 minutos.", "Añade la carne picada y dórala.", "Incorpora el tomate rallado y cocina 10 minutos.", "Mezcla con la pasta cocida y sirve."]
  },
  {
    id: "c13", name: "Buddha bowl vegano de tofu y quinoa", meal: "comida", emoji: "🌱",
    time: 25, kcal: 510, p: 24, f: 20, c: 58, tags: ["veg", "vgn", "sg", "sl"], budget: 2,
    ing: [["Tofu firme", "150 g", "Legumbres"], ["Quinoa cocida", "150 g", "Cereales"], ["Boniato asado", "120 g", "Verduras"], ["Espinacas", "50 g", "Verduras"], ["Aguacate", "1/4 unidad", "Frutas"], ["Aceite de oliva", "1 cucharada", "Otros"], ["Semillas de lino", "10 g", "Otros"]],
    steps: ["Dora el tofu en dados con un poco de aceite.", "Asa el boniato en dados al horno o airfryer.", "Monta el bowl: quinoa, espinacas, boniato, tofu y aguacate.", "Aliña y espolvorea las semillas."]
  },
  {
    id: "c14", name: "Merluza en salsa verde con patatas", meal: "comida", emoji: "🐠",
    time: 30, kcal: 440, p: 34, f: 14, c: 44, tags: ["sg", "sl"], budget: 2,
    ing: [["Merluza", "180 g", "Pescados"], ["Patata cocida", "200 g", "Verduras"], ["Guisantes", "60 g", "Legumbres"], ["Ajo", "2 dientes", "Verduras"], ["Perejil", "1 manojo", "Verduras"], ["Aceite de oliva", "1 cucharada", "Otros"]],
    steps: ["Dora el ajo laminado en una cazuela con aceite.", "Añade un vaso de agua o caldo, el perejil picado y los guisantes.", "Incorpora la merluza y las patatas; cocina 8 minutos tapado.", "Menea la cazuela para ligar la salsa y sirve."]
  },
  {
    id: "c15", name: "Wrap de pollo, aguacate y vegetales", meal: "comida", emoji: "🌯",
    time: 15, kcal: 480, p: 34, f: 18, c: 46, tags: ["sl"], budget: 2,
    ing: [["Tortilla de trigo (wrap)", "1 unidad", "Cereales"], ["Pechuga de pollo", "130 g", "Carnes"], ["Aguacate", "1/4 unidad", "Frutas"], ["Lechuga", "40 g", "Verduras"], ["Tomate", "1/2 unidad", "Verduras"], ["Yogur natural", "30 g", "Lácteos"]],
    steps: ["Haz el pollo a la plancha en tiras.", "Unta el wrap con el yogur y el aguacate machacado.", "Rellena con el pollo, la lechuga y el tomate.", "Enrolla apretado y marca en la sartén 1 minuto."]
  },
  {
    id: "c16", name: "Garbanzos al curry con arroz", meal: "comida", emoji: "🍛",
    time: 25, kcal: 520, p: 18, f: 16, c: 76, tags: ["veg", "vgn", "sg", "sl"], budget: 1,
    ing: [["Garbanzos cocidos", "220 g", "Legumbres"], ["Arroz basmati cocido", "150 g", "Cereales"], ["Tomate", "2 unidades", "Verduras"], ["Cebolla", "1/2 unidad", "Verduras"], ["Leche de coco ligera", "100 ml", "Otros"], ["Curry en polvo", "1 cucharada", "Otros"], ["Aceite de oliva", "1 cucharadita", "Otros"]],
    steps: ["Sofríe la cebolla, añade el curry y remueve 30 segundos.", "Incorpora el tomate rallado y cocina 5 minutos.", "Añade los garbanzos y la leche de coco; cocina 10 minutos.", "Sirve sobre el arroz basmati."]
  },
  {
    id: "c17", name: "Solomillo de cerdo con puré de calabaza", meal: "comida", emoji: "🍖",
    time: 30, kcal: 470, p: 40, f: 14, c: 42, tags: ["sg", "sl"], budget: 2,
    ing: [["Solomillo de cerdo", "160 g", "Carnes"], ["Calabaza", "300 g", "Verduras"], ["Patata cocida", "120 g", "Verduras"], ["Aceite de oliva", "1 cucharada", "Otros"], ["Romero", "1 rama", "Otros"]],
    steps: ["Cuece la calabaza y la patata 15 minutos y tritura con sal y aceite.", "Marca el solomillo salpimentado 3 minutos por lado con el romero.", "Deja reposar la carne 3 minutos y córtala en medallones.", "Sirve sobre el puré."]
  },
  {
    id: "c18", name: "Ensalada templada de arroz, atún y huevo", meal: "comida", emoji: "🥗",
    time: 20, kcal: 490, p: 32, f: 14, c: 56, tags: ["sg", "sl"], budget: 1,
    ing: [["Arroz integral cocido", "170 g", "Cereales"], ["Atún al natural (lata)", "2 latas", "Pescados"], ["Huevo", "1 unidad", "Lácteos"], ["Tomate cherry", "8 unidades", "Verduras"], ["Maíz dulce", "50 g", "Verduras"], ["Aceite de oliva", "1 cucharada", "Otros"]],
    steps: ["Cuece el huevo 10 minutos y trocéalo.", "Mezcla el arroz templado con el atún, el maíz y los cherry.", "Añade el huevo y aliña con aceite y sal."]
  },
  {
    id: "c19", name: "Fideuá ligera de sepia y gambas", meal: "comida", emoji: "🦐",
    time: 35, kcal: 480, p: 32, f: 12, c: 60, tags: ["sl"], budget: 3,
    ing: [["Sepia", "120 g", "Pescados"], ["Gambas", "80 g", "Pescados"], ["Pasta cocida", "170 g", "Cereales"], ["Tomate", "1 unidad", "Verduras"], ["Ajo", "2 dientes", "Verduras"], ["Aceite de oliva", "1 cucharada", "Otros"], ["Pimentón", "1 cucharadita", "Otros"]],
    steps: ["Sofríe el ajo, la sepia en dados y el pimentón.", "Añade el tomate rallado y los fideos; cubre con caldo caliente.", "Cocina 8 minutos y añade las gambas los últimos 3.", "Deja reposar 3 minutos antes de servir."]
  },
  {
    id: "c20", name: "Chili vegetariano con alubias y soja", meal: "comida", emoji: "🌶️",
    time: 35, kcal: 490, p: 32, f: 10, c: 68, tags: ["veg", "vgn", "sg", "sl"], budget: 1,
    ing: [["Alubias cocidas", "200 g", "Legumbres"], ["Soja texturizada", "40 g", "Legumbres"], ["Tomate", "2 unidades", "Verduras"], ["Pimiento rojo", "1/2 unidad", "Verduras"], ["Cebolla", "1/2 unidad", "Verduras"], ["Maíz dulce", "50 g", "Verduras"], ["Comino y chile", "al gusto", "Otros"], ["Aceite de oliva", "1 cucharada", "Otros"]],
    steps: ["Hidrata la soja texturizada 10 minutos en agua caliente.", "Sofríe la cebolla y el pimiento; añade las especias.", "Incorpora el tomate rallado, las alubias, la soja y el maíz.", "Cocina 15 minutos a fuego suave."]
  },
  {
    id: "c21", name: "Pollo al horno con patatas panadera", meal: "comida", emoji: "🍗",
    time: 50, kcal: 550, p: 42, f: 18, c: 52, tags: ["sg", "sl"], budget: 1,
    ing: [["Muslo de pollo sin piel", "200 g", "Carnes"], ["Patata asada", "220 g", "Verduras"], ["Cebolla", "1/2 unidad", "Verduras"], ["Pimiento verde", "1/2 unidad", "Verduras"], ["Aceite de oliva", "1 cucharada", "Otros"], ["Tomillo", "1 pizca", "Otros"]],
    steps: ["Corta la patata, la cebolla y el pimiento en rodajas y ponlos de cama en la bandeja.", "Coloca el pollo salpimentado encima con el tomillo y el aceite.", "Hornea 40 minutos a 190 °C, regando a mitad de cocción."]
  },
  {
    id: "c22", name: "Poke bowl de atún fresco", meal: "comida", emoji: "🍣",
    time: 20, kcal: 510, p: 34, f: 16, c: 56, tags: ["sl"], budget: 3,
    ing: [["Atún fresco", "130 g", "Pescados"], ["Arroz blanco cocido", "170 g", "Cereales"], ["Aguacate", "1/4 unidad", "Frutas"], ["Edamame", "60 g", "Legumbres"], ["Pepino", "1/2 unidad", "Verduras"], ["Salsa de soja sin gluten", "1 cucharada", "Otros"], ["Semillas de lino", "5 g", "Otros"]],
    steps: ["Corta el atún en dados y marínalo 10 minutos con la soja.", "Monta el bowl con arroz de base.", "Añade el atún, el edamame, el pepino y el aguacate.", "Termina con las semillas por encima."]
  },
  {
    id: "c23", name: "Berenjenas rellenas de carne de pavo", meal: "comida", emoji: "🍆",
    time: 45, kcal: 430, p: 32, f: 16, c: 38, tags: ["sg"], budget: 2,
    ing: [["Berenjena", "1 unidad grande", "Verduras"], ["Carne picada de pollo/pavo", "140 g", "Carnes"], ["Tomate", "1 unidad", "Verduras"], ["Cebolla", "1/2 unidad", "Verduras"], ["Queso curado", "20 g", "Lácteos"], ["Aceite de oliva", "1 cucharada", "Otros"]],
    steps: ["Asa la berenjena partida por la mitad 25 minutos a 200 °C.", "Sofríe la cebolla, la carne y el tomate; añade la pulpa de la berenjena.", "Rellena las berenjenas y cubre con el queso rallado.", "Gratina 5 minutos."]
  },
  {
    id: "c24", name: "Lasaña de calabacín y lentejas", meal: "comida", emoji: "🫕",
    time: 45, kcal: 450, p: 26, f: 16, c: 50, tags: ["veg", "sg"], budget: 2,
    ing: [["Calabacín", "1 unidad grande", "Verduras"], ["Lentejas cocidas", "200 g", "Legumbres"], ["Tomate", "2 unidades", "Verduras"], ["Cebolla", "1/2 unidad", "Verduras"], ["Mozzarella fresca", "60 g", "Lácteos"], ["Aceite de oliva", "1 cucharada", "Otros"]],
    steps: ["Corta el calabacín en láminas finas a lo largo y márcalo en la plancha.", "Sofríe cebolla y tomate; añade las lentejas y cocina 5 minutos.", "Monta capas de calabacín y relleno en una fuente.", "Cubre con la mozzarella y gratina 10 minutos a 200 °C."]
  },

  // ==================== CENAS (16) ====================
  {
    id: "n1", name: "Merluza al vapor con patata y judías verdes", meal: "cena", emoji: "🐠",
    time: 25, kcal: 380, p: 32, f: 8, c: 44, tags: ["sg", "sl"], budget: 2,
    ing: [["Merluza", "180 g", "Pescados"], ["Patata cocida", "200 g", "Verduras"], ["Judías verdes", "150 g", "Verduras"], ["Aceite de oliva", "1 cucharada", "Otros"], ["Limón", "1/2 unidad", "Frutas"]],
    steps: ["Cuece la patata y las judías verdes 15 minutos.", "Cocina la merluza al vapor o microondas 4 minutos.", "Aliña todo con aceite de oliva, limón y sal."]
  },
  {
    id: "n2", name: "Revuelto de champiñones y gambas", meal: "cena", emoji: "🍤",
    time: 15, kcal: 320, p: 34, f: 16, c: 8, tags: ["sg", "sl"], budget: 2,
    ing: [["Huevo", "2 unidades", "Lácteos"], ["Gambas", "120 g", "Pescados"], ["Champiñones", "150 g", "Verduras"], ["Aceite de oliva", "1 cucharada", "Otros"], ["Ajo", "1 diente", "Verduras"]],
    steps: ["Saltea el ajo laminado con los champiñones 5 minutos.", "Añade las gambas y cocina 3 minutos.", "Vierte los huevos batidos y remueve hasta cuajar."]
  },
  {
    id: "n3", name: "Crema de calabacín con picatostes", meal: "cena", emoji: "🥣",
    time: 25, kcal: 290, p: 10, f: 12, c: 36, tags: ["veg", "vgn", "sl"], budget: 1,
    ing: [["Calabacín", "2 unidades", "Verduras"], ["Cebolla", "1/2 unidad", "Verduras"], ["Patata cocida", "1 unidad", "Verduras"], ["Aceite de oliva", "1 cucharada", "Otros"], ["Pan integral", "1 rebanada", "Cereales"]],
    steps: ["Sofríe la cebolla, añade el calabacín y la patata troceados.", "Cubre con agua y cuece 15 minutos.", "Tritura hasta obtener una crema fina.", "Sirve con el pan tostado en dados."]
  },
  {
    id: "n4", name: "Ensalada templada de tofu y verduras", meal: "cena", emoji: "🥙",
    time: 20, kcal: 360, p: 20, f: 18, c: 28, tags: ["veg", "vgn", "sg", "sl"], budget: 2,
    ing: [["Tofu", "150 g", "Legumbres"], ["Espinacas", "80 g", "Verduras"], ["Tomate", "1 unidad", "Verduras"], ["Pimiento rojo", "1/2 unidad", "Verduras"], ["Aceite de oliva", "1 cucharada", "Otros"], ["Salsa de soja sin gluten", "1 cucharada", "Otros"]],
    steps: ["Dora el tofu en dados con un poco de aceite.", "Saltea el pimiento en tiras 4 minutos.", "Monta la ensalada con espinacas, tomate, pimiento y tofu.", "Aliña con aceite y salsa de soja."]
  },
  {
    id: "n5", name: "Tortilla francesa con ensalada completa", meal: "cena", emoji: "🥚",
    time: 12, kcal: 340, p: 22, f: 22, c: 12, tags: ["veg", "sg", "sl"], budget: 1,
    ing: [["Huevo", "3 unidades", "Lácteos"], ["Lechuga", "80 g", "Verduras"], ["Tomate", "1 unidad", "Verduras"], ["Pepino", "1/2 unidad", "Verduras"], ["Aceite de oliva", "1 cucharada", "Otros"]],
    steps: ["Bate los huevos y cuaja la tortilla a fuego medio.", "Prepara la ensalada con lechuga, tomate y pepino.", "Aliña con aceite y sal, y sirve junto a la tortilla."]
  },
  {
    id: "n6", name: "Dorada a la plancha con verduras asadas", meal: "cena", emoji: "🐟",
    time: 30, kcal: 350, p: 30, f: 14, c: 24, tags: ["sg", "sl"], budget: 3,
    ing: [["Dorada", "180 g", "Pescados"], ["Berenjena", "1/2 unidad", "Verduras"], ["Calabacín", "1/2 unidad", "Verduras"], ["Pimiento rojo", "1/2 unidad", "Verduras"], ["Aceite de oliva", "1 cucharada", "Otros"]],
    steps: ["Asa las verduras en rodajas al horno a 200 °C durante 20 minutos.", "Haz la dorada a la plancha 3-4 minutos por cada lado.", "Sirve con un chorrito de aceite de oliva virgen."]
  },
  {
    id: "n7", name: "Bacalao con coliflor gratinada ligera", meal: "cena", emoji: "🥦",
    time: 30, kcal: 330, p: 34, f: 12, c: 20, tags: ["sg"], budget: 2,
    ing: [["Bacalao", "180 g", "Pescados"], ["Coliflor", "250 g", "Verduras"], ["Queso curado", "20 g", "Lácteos"], ["Aceite de oliva", "1 cucharada", "Otros"]],
    steps: ["Cuece la coliflor 10 minutos.", "Hornea el bacalao 12 minutos a 190 °C.", "Gratina la coliflor con el queso rallado 5 minutos.", "Sirve todo junto con un hilo de aceite."]
  },
  {
    id: "n8", name: "Crema de calabaza con huevo duro", meal: "cena", emoji: "🎃",
    time: 25, kcal: 300, p: 14, f: 13, c: 32, tags: ["veg", "sg", "sl"], budget: 1,
    ing: [["Calabaza", "350 g", "Verduras"], ["Puerro", "1 unidad", "Verduras"], ["Huevo", "1 unidad", "Lácteos"], ["Aceite de oliva", "1 cucharada", "Otros"], ["Pipas de calabaza", "10 g", "Otros"]],
    steps: ["Sofríe el puerro y añade la calabaza en dados.", "Cubre con agua y cuece 15 minutos; tritura.", "Cuece el huevo 10 minutos y pícalo.", "Sirve la crema con el huevo y las pipas por encima."]
  },
  {
    id: "n9", name: "Salteado de sepia con verduras", meal: "cena", emoji: "🦑",
    time: 18, kcal: 290, p: 28, f: 10, c: 22, tags: ["sg", "sl"], budget: 2,
    ing: [["Sepia", "180 g", "Pescados"], ["Calabacín", "1/2 unidad", "Verduras"], ["Pimiento verde", "1/2 unidad", "Verduras"], ["Cebolla", "1/2 unidad", "Verduras"], ["Ajo", "1 diente", "Verduras"], ["Aceite de oliva", "1 cucharada", "Otros"]],
    steps: ["Saltea las verduras en juliana 5 minutos y resérvalas.", "Sube el fuego y saltea la sepia en tiras 3 minutos.", "Junta todo, añade el ajo picado y saltea 1 minuto más."]
  },
  {
    id: "n10", name: "Pizza casera de base de tortilla integral", meal: "cena", emoji: "🍕",
    time: 15, kcal: 420, p: 26, f: 18, c: 40, tags: [], budget: 1,
    ing: [["Tortilla de trigo (wrap)", "1 unidad", "Cereales"], ["Salsa de tomate", "50 g", "Otros"], ["Mozzarella fresca", "60 g", "Lácteos"], ["Fiambre de pavo", "50 g", "Carnes"], ["Champiñones", "50 g", "Verduras"], ["Orégano", "1 pizca", "Otros"]],
    steps: ["Extiende la salsa de tomate sobre el wrap.", "Reparte la mozzarella, el pavo y los champiñones laminados.", "Hornea 8-10 minutos a 220 °C hasta que el borde esté crujiente.", "Termina con orégano."]
  },
  {
    id: "n11", name: "Gazpacho con tosta de queso fresco", meal: "cena", emoji: "🍅",
    time: 15, kcal: 310, p: 14, f: 14, c: 32, tags: ["veg"], budget: 1,
    ing: [["Tomate", "4 unidades", "Verduras"], ["Pepino", "1/2 unidad", "Verduras"], ["Pimiento verde", "1/2 unidad", "Verduras"], ["Pan integral", "1 rebanada", "Cereales"], ["Queso fresco tipo Burgos", "80 g", "Lácteos"], ["Aceite de oliva", "1 cucharada", "Otros"]],
    steps: ["Tritura el tomate, el pepino, el pimiento, aceite, sal y un chorrito de vinagre.", "Enfría el gazpacho al menos 30 minutos.", "Tuesta el pan y colócale el queso fresco encima.", "Sirve bien frío."]
  },
  {
    id: "n12", name: "Pechuga de pavo con pisto de verduras", meal: "cena", emoji: "🍆",
    time: 30, kcal: 360, p: 38, f: 12, c: 24, tags: ["sg", "sl"], budget: 2,
    ing: [["Pechuga de pavo", "160 g", "Carnes"], ["Calabacín", "1/2 unidad", "Verduras"], ["Berenjena", "1/2 unidad", "Verduras"], ["Pimiento rojo", "1/2 unidad", "Verduras"], ["Tomate", "2 unidades", "Verduras"], ["Aceite de oliva", "1 cucharada", "Otros"]],
    steps: ["Sofríe todas las verduras en dados pequeños 15 minutos.", "Añade el tomate rallado y cocina 10 minutos más.", "Haz el pavo a la plancha y sírvelo sobre el pisto."]
  },
  {
    id: "n13", name: "Sopa de fideos con pollo desmigado", meal: "cena", emoji: "🍜",
    time: 25, kcal: 330, p: 28, f: 8, c: 38, tags: ["sl"], budget: 1,
    ing: [["Pechuga de pollo", "120 g", "Carnes"], ["Fideos de arroz cocidos", "120 g", "Cereales"], ["Zanahoria", "1 unidad", "Verduras"], ["Puerro", "1/2 unidad", "Verduras"], ["Apio", "1 rama", "Verduras"]],
    steps: ["Cuece el pollo con la zanahoria, el puerro y el apio 15 minutos.", "Desmiga el pollo y cuela el caldo.", "Cuece los fideos en el caldo 4 minutos.", "Sirve con el pollo y las verduras troceadas."]
  },
  {
    id: "n14", name: "Ensalada de salmón ahumado y aguacate", meal: "cena", emoji: "🥑",
    time: 10, kcal: 370, p: 24, f: 24, c: 14, tags: ["sg", "sl"], budget: 3,
    ing: [["Salmón ahumado", "80 g", "Pescados"], ["Aguacate", "1/2 unidad", "Frutas"], ["Canónigos", "60 g", "Verduras"], ["Tomate cherry", "8 unidades", "Verduras"], ["Aceite de oliva", "1 cucharadita", "Otros"], ["Limón", "1/4 unidad", "Frutas"]],
    steps: ["Coloca los canónigos de base con los cherry partidos.", "Añade el aguacate laminado y el salmón en tiras.", "Aliña con aceite, limón y pimienta."]
  },
  {
    id: "n15", name: "Hamburguesa de pollo con ensalada de col", meal: "cena", emoji: "🍔",
    time: 20, kcal: 400, p: 32, f: 16, c: 32, tags: ["sl"], budget: 1,
    ing: [["Hamburguesa de pollo", "130 g", "Carnes"], ["Pan integral", "1 panecillo", "Cereales"], ["Repollo", "80 g", "Verduras"], ["Zanahoria", "1/2 unidad", "Verduras"], ["Yogur natural", "40 g", "Lácteos"], ["Tomate", "1/2 unidad", "Verduras"]],
    steps: ["Haz la hamburguesa a la plancha 4 minutos por lado.", "Mezcla el repollo y la zanahoria rallados con el yogur para la ensalada.", "Monta el pan con la hamburguesa y el tomate; sirve la col al lado."]
  },
  {
    id: "n16", name: "Huevos al plato con tomate y guisantes", meal: "cena", emoji: "🍳",
    time: 20, kcal: 340, p: 20, f: 18, c: 24, tags: ["veg", "sg", "sl"], budget: 1,
    ing: [["Huevo", "2 unidades", "Lácteos"], ["Tomate", "2 unidades", "Verduras"], ["Guisantes", "80 g", "Legumbres"], ["Cebolla", "1/2 unidad", "Verduras"], ["Aceite de oliva", "1 cucharada", "Otros"]],
    steps: ["Sofríe la cebolla y el tomate rallado 8 minutos.", "Añade los guisantes y cocina 3 minutos.", "Casca los huevos encima, tapa y cuaja al gusto.", "Sirve directamente en la sartén."]
  },

  // ==================== SNACKS / MERIENDAS (14) ====================
  {
    id: "s1", name: "Yogur con nueces y manzana", meal: "snack", emoji: "🍎",
    time: 3, kcal: 220, p: 8, f: 10, c: 24, tags: ["veg", "sg"], budget: 1,
    ing: [["Yogur natural", "125 g", "Lácteos"], ["Manzana", "1 unidad", "Frutas"], ["Nueces", "15 g", "Otros"]],
    steps: ["Trocea la manzana.", "Mézclala con el yogur y las nueces."]
  },
  {
    id: "s2", name: "Tortitas de arroz con crema de cacahuete", meal: "snack", emoji: "🥜",
    time: 3, kcal: 240, p: 8, f: 12, c: 26, tags: ["veg", "vgn", "sg", "sl"], budget: 1,
    ing: [["Tortitas de arroz", "3 unidades", "Cereales"], ["Crema de cacahuete", "20 g", "Otros"], ["Plátano", "1/2 unidad", "Frutas"]],
    steps: ["Unta las tortitas con la crema de cacahuete.", "Añade rodajas de plátano por encima."]
  },
  {
    id: "s3", name: "Queso fresco batido con miel y almendras", meal: "snack", emoji: "🍯",
    time: 3, kcal: 210, p: 20, f: 8, c: 16, tags: ["veg", "sg"], budget: 1,
    ing: [["Queso fresco batido 0%", "200 g", "Lácteos"], ["Miel", "1 cucharadita", "Otros"], ["Almendras", "12 g", "Otros"]],
    steps: ["Sirve el queso batido en un bol.", "Añade la miel y las almendras troceadas."]
  },
  {
    id: "s4", name: "Hummus con crudités de zanahoria y pepino", meal: "snack", emoji: "🥕",
    time: 5, kcal: 190, p: 7, f: 10, c: 18, tags: ["veg", "vgn", "sg", "sl"], budget: 1,
    ing: [["Hummus", "80 g", "Legumbres"], ["Zanahoria", "1 unidad", "Verduras"], ["Pepino", "1/2 unidad", "Verduras"]],
    steps: ["Corta la zanahoria y el pepino en bastones.", "Sírvelos con el hummus para mojar."]
  },
  {
    id: "s5", name: "Batido de plátano y cacahuete", meal: "snack", emoji: "🥤",
    time: 5, kcal: 310, p: 14, f: 12, c: 38, tags: ["veg"], budget: 1,
    ing: [["Plátano", "1 unidad", "Frutas"], ["Leche semidesnatada", "250 ml", "Lácteos"], ["Crema de cacahuete", "15 g", "Otros"], ["Avena en copos", "20 g", "Cereales"]],
    steps: ["Tritura todos los ingredientes hasta obtener un batido cremoso.", "Sirve frío."]
  },
  {
    id: "s6", name: "Bol de edamame especiado", meal: "snack", emoji: "🫛",
    time: 8, kcal: 180, p: 16, f: 8, c: 12, tags: ["veg", "vgn", "sg", "sl"], budget: 2,
    ing: [["Edamame", "150 g", "Legumbres"], ["Aceite de oliva", "1 cucharadita", "Otros"], ["Pimentón", "1 pizca", "Otros"]],
    steps: ["Cuece el edamame 5 minutos en agua con sal.", "Escurre y adereza con aceite y pimentón."]
  },
  {
    id: "s7", name: "Batido recuperador de proteína y fruta", meal: "snack", emoji: "💪",
    time: 5, kcal: 260, p: 28, f: 4, c: 30, tags: ["veg", "sg"], budget: 2,
    ing: [["Proteína whey (polvo)", "30 g", "Otros"], ["Plátano", "1 unidad", "Frutas"], ["Leche desnatada", "250 ml", "Lácteos"], ["Canela", "1 pizca", "Otros"]],
    steps: ["Bate la proteína con la leche y el plátano.", "Ideal en los 60 minutos posteriores al entrenamiento."]
  },
  {
    id: "s8", name: "Tosta de requesón, tomate y orégano", meal: "snack", emoji: "🍞",
    time: 5, kcal: 220, p: 13, f: 8, c: 24, tags: ["veg"], budget: 1,
    ing: [["Pan integral", "1 rebanada", "Cereales"], ["Requesón", "80 g", "Lácteos"], ["Tomate cherry", "6 unidades", "Verduras"], ["Orégano", "1 pizca", "Otros"]],
    steps: ["Tuesta el pan y unta el requesón.", "Añade los cherry partidos, sal y orégano."]
  },
  {
    id: "s9", name: "Fruta con puñado de frutos secos", meal: "snack", emoji: "🍊",
    time: 2, kcal: 230, p: 6, f: 13, c: 24, tags: ["veg", "vgn", "sg", "sl"], budget: 1,
    ing: [["Naranja", "1 unidad", "Frutas"], ["Almendras", "20 g", "Otros"], ["Nueces", "10 g", "Otros"]],
    steps: ["Pela la naranja y acompáñala con los frutos secos.", "El snack más rápido y completo."]
  },
  {
    id: "s10", name: "Palomitas caseras al punto de sal", meal: "snack", emoji: "🍿",
    time: 8, kcal: 160, p: 5, f: 5, c: 26, tags: ["veg", "vgn", "sg", "sl"], budget: 1,
    ing: [["Palomitas caseras (sin freír)", "35 g de maíz", "Otros"], ["Aceite de oliva", "1 cucharadita", "Otros"], ["Sal", "1 pizca", "Otros"]],
    steps: ["Calienta el aceite en una olla con tapa.", "Añade el maíz y tapa hasta que dejen de explotar.", "Sala ligeramente y sirve."]
  },
  {
    id: "s11", name: "Kéfir con arándanos y semillas de chía", meal: "snack", emoji: "🫐",
    time: 3, kcal: 200, p: 9, f: 9, c: 21, tags: ["veg", "sg"], budget: 2,
    ing: [["Kéfir", "250 ml", "Lácteos"], ["Arándanos", "70 g", "Frutas"], ["Semillas de chía", "10 g", "Otros"]],
    steps: ["Sirve el kéfir en un vaso o bol.", "Añade los arándanos y las semillas de chía."]
  },
  {
    id: "s12", name: "Rollitos de pavo y queso fresco", meal: "snack", emoji: "🌯",
    time: 5, kcal: 180, p: 22, f: 8, c: 5, tags: ["sg"], budget: 1,
    ing: [["Fiambre de pavo", "80 g", "Carnes"], ["Queso fresco tipo Burgos", "60 g", "Lácteos"], ["Pepino", "1/4 unidad", "Verduras"]],
    steps: ["Extiende las lonchas de pavo.", "Coloca un bastón de queso y pepino en cada una y enrolla."]
  },
  {
    id: "s13", name: "Onigiri fácil de arroz y atún", meal: "snack", emoji: "🍙",
    time: 15, kcal: 250, p: 14, f: 3, c: 42, tags: ["sl"], budget: 1,
    ing: [["Arroz blanco cocido", "130 g", "Cereales"], ["Atún al natural (lata)", "1 lata", "Pescados"], ["Salsa de soja sin gluten", "1 cucharadita", "Otros"]],
    steps: ["Mezcla el atún escurrido con la soja.", "Forma triángulos de arroz con el relleno dentro.", "Perfecto para llevar."]
  },
  {
    id: "s14", name: "Chocolate negro con nueces", meal: "snack", emoji: "🍫",
    time: 1, kcal: 210, p: 4, f: 16, c: 12, tags: ["veg", "vgn", "sg", "sl"], budget: 1,
    ing: [["Chocolate negro 85%", "20 g", "Otros"], ["Nueces", "15 g", "Otros"]],
    steps: ["Combina 2 onzas de chocolate con las nueces.", "Un capricho saciante y rico en antioxidantes."]
  },
];

// ============================================================
// Consejos de la IA para la pantalla de inicio
// ============================================================

const AI_TIPS = {
  perder: [
    "Prioriza proteína en cada comida: aumenta la saciedad y protege tu masa muscular durante el déficit.",
    "Bebe un vaso de agua antes de cada comida; ayuda a controlar el apetito.",
    "Las verduras de hoja verde te permiten comer volumen con muy pocas calorías.",
    "Evita las calorías líquidas: refrescos y zumos suman rápido sin saciarte.",
    "Dormir 7-8 horas regula las hormonas del hambre y facilita perder peso.",
    "Come despacio: el cerebro tarda ~20 minutos en registrar la saciedad.",
    "Planifica las cenas con antelación: es el momento del día con más picoteo impulsivo.",
    "Un día alto en calorías no arruina nada; la media semanal es lo que cuenta.",
    "Sube las escaleras y camina en tus llamadas: el movimiento no planificado (NEAT) marca la diferencia.",
    "Sirve la comida en platos más pequeños: comerás menos sin darte cuenta."
  ],
  ganar: [
    "Añade grasas saludables (aceite de oliva, frutos secos, aguacate) para sumar calorías fácilmente.",
    "Los batidos con avena, plátano y crema de cacahuete son una forma sencilla de aumentar calorías.",
    "Come 4-5 veces al día para repartir el superávit sin sentirte demasiado lleno.",
    "No te saltes comidas: la constancia es clave para ganar peso de forma saludable.",
    "Los frutos secos entre horas suman cientos de calorías de calidad sin esfuerzo.",
    "Bebe las calorías si te cuesta comer: batidos y smoothies llenan menos que la comida sólida."
  ],
  musculo: [
    "Consume 1,8-2,2 g de proteína por kilo de peso repartida en 3-5 tomas.",
    "La comida posterior al entrenamiento debe combinar proteína y carbohidratos.",
    "El descanso es tu aliado: el músculo crece mientras duermes, no mientras entrenas.",
    "Prioriza el progreso en tus entrenamientos: sin estímulo no hay crecimiento.",
    "No temas a los carbohidratos: son el combustible de tus entrenamientos.",
    "La creatina monohidrato es el suplemento con más evidencia científica; consulta a un profesional.",
    "Gana peso despacio (0,2-0,4 kg/semana) para maximizar músculo y minimizar grasa."
  ],
  mantener: [
    "Mantén horarios de comida regulares para estabilizar tu apetito.",
    "El método del plato: mitad verduras, un cuarto proteína, un cuarto carbohidratos.",
    "Pésate una vez por semana en las mismas condiciones para detectar cambios a tiempo.",
    "La regla 80/20: come saludable el 80% del tiempo y disfruta sin culpa el 20%.",
    "Cocinar en casa te da control total sobre ingredientes y cantidades."
  ],
  saludable: [
    "Intenta que la mayoría de tu compra sean alimentos sin etiqueta: frutas, verduras, carnes, pescados y legumbres.",
    "Incluye legumbres al menos 3 veces por semana: son fuente de fibra y proteína vegetal.",
    "Reduce los ultraprocesados poco a poco; los cambios sostenibles son los que duran.",
    "Añade una pieza de fruta a media mañana en lugar de bollería.",
    "El pescado azul 2 veces por semana aporta omega-3 para tu corazón.",
    "Colorea tu plato: cuantos más colores naturales, más variedad de nutrientes.",
    "Hidrátate antes de tener sed: la sed ya es señal de deshidratación leve."
  ]
};

const SHOP_CATEGORIES = ["Frutas", "Verduras", "Carnes", "Pescados", "Lácteos", "Cereales", "Legumbres", "Otros"];
const SHOP_CAT_EMOJI = { Frutas: "🍎", Verduras: "🥦", Carnes: "🍗", Pescados: "🐟", "Lácteos": "🥛", Cereales: "🌾", Legumbres: "🫘", Otros: "🛒" };
