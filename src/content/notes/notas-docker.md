---
title: Notas de Docker
date: 2026-04-27
descripcion: Notas acerca de docker
readtime: 15
---

# Notas de Docker
## ¿Qué es Docker?
**Docker es una plataforma de software que permite a los desarrolladores crear, desplegar y ejecutar aplicaciones en contenedores**. Un contenedor es una unidad estándar de software que empaqueta el código de una aplicación junto con todas sus dependencias, bibliotecas y configuraciones necesarias para que la aplicación se ejecute de manera consistente en cualquier entorno. Docker facilita la creación, el despliegue y la gestión de aplicaciones en contenedores, lo que permite a los desarrolladores centrarse en escribir código sin preocuparse por las diferencias entre los entornos de desarrollo, prueba y producción.

- Docker
- Contenedores
- Imágenes de Docker

```
docker run hello-world
```

## ¿Qué es un contenedor?
Un contenedor es una unidad de software que empaqueta una aplicación y todas sus dependencias, bibliotecas y configuraciones necesarias para que la aplicación se ejecute de manera consistente en cualquier entorno. Los contenedores son ligeros y portátiles, lo que los hace ideales para el desarrollo, despliegue y gestión de aplicaciones. A diferencia de las máquinas virtuales, los contenedores comparten el mismo sistema operativo subyacente, lo que los hace más eficientes en términos de recursos y rendimiento.
## ¿Qué es una imagen de Docker?
Una imagen de Docker es una plantilla inmutable que contiene el código de una aplicación, sus dependencias, bibliotecas y configuraciones necesarias para ejecutar la aplicación en un contenedor. Las imágenes de Docker se utilizan para crear contenedores. Una imagen de Docker se construye a partir de un archivo llamado Dockerfile, que define las instrucciones para construir la imagen. Las imágenes de Docker se pueden compartir a través de registros de Docker, como Docker Hub, lo que facilita la distribución y el despliegue de aplicaciones en contenedores. 