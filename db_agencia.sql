create database db_agencia;

create table clientes(
    id_cliente int primary key auto_increment,
    nombre varchar(100) not null,
    email varchar(50) null,
    telefono varchar(15) not null
);

create table cotizaciones(
    id_cotizacion int primary key auto_increment,
    id_cliente int not null,
    fecha_ini_viaje date not null,
    fecha_fin_viaje date not null,
    destino varchar(100) not null,
    cant_adultos int not null,
    cant_menores int not null,
    hotel varchar(100) null,
    precio decimal(10,2),
    estado varchar(15),
    doc_cotizacion varchar(200),
    foreign key (id_cliente) references clientes(id_cliente) 
);

create table estados(
    estado varchar(20) not null
);

insert into estados (estado) values('pendiente'),('atendido'),('cancelado'),('aceptado');

insert into clientes(nombre, email, telefono) values('juan perez', 'juanp@mail.com','1234567891');