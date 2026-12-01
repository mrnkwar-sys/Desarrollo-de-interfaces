```java

src/
    domain/
        entities/
            class Pista
                - int id (get)
                - int idDeporte (get)
                - string nombre (get/set)

            class Deporte
                - int id (get)
                - string nombre (get/set)
                - string descripcion (get/set)

            class Reserva
                - int id (get)
                - Date fecha (get/set)
                - Datetime horaInicio (get/set)
                - Datetime horaFin (get/set)
                - string nombreResponsable (get/set)
                - int numParticipantes (get/set)
                
        interfaces/
            repositories/
                IR
    data/
    application/
    presentation/