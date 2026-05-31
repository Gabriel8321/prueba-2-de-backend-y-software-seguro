Manual para hacer funcionar el codigo 

1. Crear una base de datos en pgAdmin 4 con el mismo nombre que dice en el archivo DDL.sql.

2. Abrir el Query tool haciendo click derecho y darle a la opcion o usando ALT + Shift + Q, tambien se puede hacer click en el simbolo 2 (de izquierda a derecha) donde dice Object explorer.

3. Copiar todos los CREATE TABLE del archivo DDL.sql que esta en la carpeta database y pegarlos en la terminal de pgAdmin 4 que se abrio al darle Query tool (asegurate que todo este bien escrito y que todos terminen con ;) para despues darle a F5 para ejecutar el script y se creen las carpetas.

4. Hacer lo mismo de arriba pero con los INSERT del archivo DML.sql de la misma carpeta database.
revisar si las tablas fueron creadas y tienen los datos agregados en object explorer abajo en tu base datos en schemas y luego en tables darle click derecho al nombre de la tabla y darle click a view/edit data en all rows (tambien se puede hacer alt+shift+v luego de darle click a la tabla) o escribir en la terminal de pgAdmin 4 select * from nombre_tabla;.

5. Abrir la terminal en visual studio code con control+ñ luego darle click en la flecha para abajo al lado del + y darle click a Command Prompt.

6. En la terminal escribir node init-y para crear el archivo package.json. En ese archivo se puede modificar el author para poner tu nombre y la description para poner una descripcion de tu codigo (lo demas no se modifica nada).

7. Instalar las dependencias utilizando el comando node install y el nombre de las dependencias requeridas estas pueden ser (hacerlo siempre que se abra en otro equipo por si hay que actualizar las dependencias):
    - nodemon
    - pg
    - cors: 
    - dotenv
    - express
    - jsonwebtoken
    - bcrypt

8. Crear un archivo .env para esto copiaremos todo lo que esta escrito en .env copy.example y agregaremos el port que se usara (normalmente el 3000), el host (que es localhost), el puerto de la base de datos (5432), el nombre de la base de datos creada con la que queremos conectar y abajo la llave secreta (un token). no olvides cambiar la password para que coincida con la que se usa para acceder a pgAdmin 4

9. Para prender el servidor se puede usar node index.js o si tenemos la dependencia nodemon npm run dev en la terminal command prompt (ten encuenta en NO CERRAR LA TERMINAL MIENTRAS EL SERVIDOR ESTE ACTIVO y si lo hiciste escribir en la terminal npx kill-port 3000 para cerrar el puerto abierto).