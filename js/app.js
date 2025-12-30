var pantalla = document.getElementById("pantalla");
var nivel = 1;
var maxima_cantidad = 1000;
var tipo = 4; //1=Suma, 2=Resta, 3=Multiplicacion, 4=Mixto
var puntos = 0;
var maxima_puntos = 0;
var incremento_puntos = 1;
var decremento_puntos = 1;

if(obtener_memoria("snaps") == null || obtener_memoria("iq") == null){
	localStorage.clear();
	guardar_snaps(0);
	guardar_iq(1);
}

//Genera un numero aleatorio
function alt(maximo,minimo){return Math.round(Math.random()*(maximo-minimo) + minimo);}

//Generadores de problemas aleatorios
//Suma
function sum(ndigitos){
	//ndigitos = ndigitos-1;
	//var x = 10**ndigitos; //Limite inferior
	//var y = (10**(ndigitos+1))-1; //Limite superior
	var n1 = alt(0,ndigitos);
	var n2 = alt(0,ndigitos);
	var parte = alt(1,3);
	var operacion,respuesta,nrespuesta,a,b,c;
	switch(parte){
		case 1:
			operacion = "? + "+String(n2)+" = "+String(n1+n2);
			respuesta = n1;
			break;
		case 2:
			operacion = String(n1)+" + ? = "+String(n1+n2);
			respuesta = n2;
			break;
		case 3:
			operacion = String(n1)+" + "+String(n2)+" = ?";
			respuesta = n1+n2;
			break;
	}
	nrespuesta = (String(respuesta).length)-1;
	a = alt(10**nrespuesta,10**(nrespuesta+1)-1);
	b = alt(10**nrespuesta,10**(nrespuesta+1)-1);
	c = alt(10**nrespuesta,10**(nrespuesta+1)-1);
	var datos = [operacion,respuesta,a,b,c];
	return datos;
}
//Resta
function res(ndigitos){
	//ndigitos = ndigitos-1;
	//var x = 10**ndigitos;
	//var y = (10**(ndigitos+1))-1;
	var n1 = alt(0,ndigitos);
	var n2 = alt(0,ndigitos);
	while(n2 > n1){n1 = alt(0,ndigitos); n2 = alt(0,ndigitos)}
	var parte = alt(1,3);
	var operacion,respuesta,nrespuesta,a,b,c;
	switch(parte){
		case 1:
			operacion = "? - "+String(n2)+" = "+String(n1-n2);
			respuesta = n1;
			break;
		case 2:
			operacion = String(n1)+" - ? = "+String(n1-n2);
			respuesta = n2;
			break;
		case 3:
			operacion = String(n1)+" - "+String(n2)+" = ?";
			respuesta = n1-n2;
			break;
	}
	nrespuesta = (String(respuesta).length)-1;
	a = alt(10**nrespuesta,10**(nrespuesta+1)-1);
	b = alt(10**nrespuesta,10**(nrespuesta+1)-1);
	c = alt(10**nrespuesta,10**(nrespuesta+1)-1);
	var datos = [operacion,respuesta,a,b,c];
	return datos;
}
//Multiplicacion
function mult(ndigitos){
	//ndigitos = ndigitos-1;
	//var x = 10**ndigitos;
	//var y = (10**(ndigitos+1))-1;
	var n1 = alt(0,ndigitos);
	var n2 = alt(0,9);
	while(n1 == 0){n1 = alt(0,ndigitos)}
	while(n2 == 0){n2 = alt(0,9)}
	var parte = alt(1,3);
	var operacion,respuesta,nrespuesta,a,b,c;
	switch(parte){
		case 1:
			operacion = "? x "+String(n2)+" = "+String(n1*n2);
			respuesta = n1;
			break;
		case 2:
			operacion = String(n1)+" x ? = "+String(n1*n2);
			respuesta = n2;
			break;
		case 3:
			operacion = String(n1)+" x "+String(n2)+" = ?";
			respuesta = n1*n2;
			break;
	}
	nrespuesta = (String(respuesta).length)-1;
	a = alt(10**nrespuesta,10**(nrespuesta+1)-1);
	b = alt(10**nrespuesta,10**(nrespuesta+1)-1);
	c = alt(10**nrespuesta,10**(nrespuesta+1)-1);
	var datos = [operacion,respuesta,a,b,c];
	return datos;
}

function problemas(){
	switch(tipo){
		case 1:return sum(maxima_cantidad);break;
		case 2:return res(maxima_cantidad);break;
		case 3:return mult(maxima_cantidad);break;
		case 4:
			var n = alt(1,3);
			switch(n){
				case 1:return sum(maxima_cantidad);break;
				case 2:return res(maxima_cantidad);break;
				case 3:return mult(maxima_cantidad);break;
			}
			break;
	}
}
//--------------------//
function guardar_snaps(valor){localStorage.setItem("snaps",valor)}
function guardar_iq(valor){localStorage.setItem("iq",valor)}
function obtener_memoria(clave){return localStorage.getItem(clave)}

function sumar_puntos(){
	puntos += incremento_puntos;
	if(obtener_memoria("snaps") < puntos){guardar_snaps(puntos)}
	if(puntos%10 == 0 && puntos > maxima_puntos){
		nivel = nivel+1;
		maxima_puntos = puntos;
	}
	if(obtener_memoria("iq") < nivel){guardar_iq(nivel)}
	refrescar();
}
function restar_puntos(){
	if(decremento_puntos > puntos){
		puntos = 0;
	}else if(puntos > 0){
		puntos -= decremento_puntos;
	}
	refrescar();
}
var animacionInterval = null;
function progreso(){
	UIkit.util.ready(function(){
		var barra = document.getElementById("js-progressbar");
		//Limpio el intervalo anterior si existe
		if(animacionInterval){clearInterval(animacionInterval)}
		barra.value = 10;
		animacionInterval = setInterval(function(){
			barra.value -= 1;
			if(barra.value <= 0){clearInterval(animacionInterval);restar_puntos()}
		},1000)
	})
}

function refrescar(){
	setTimeout(function(){m.render(pantalla,m(juego));progreso()},200);
}

function asignar_valores(){
	var [b1,b2,b3,b4] = [alt(0,3),alt(0,3),alt(0,3),alt(0,3)];
	while(b1 == b2 || b1 == b3 || b1 == b4){b1 = alt(0,3);}
	while(b2 == b1 || b2 == b3 || b2 == b4){b2 = alt(0,3);}
	while(b3 == b1 || b3 == b2 || b3 == b4){b3 = alt(0,3);}
	while(b4 == b1 || b4 == b2 || b4 == b3){b4 = alt(0,3);}
	return [b1,b2,b3,b4];
}
function link(direccion){
	window.open(direccion,'_self');
}

var juego = {
	view:function(){
		var estructura = problemas();
		var [problema,solucion,a,b,c] = estructura;
		var boton1,boton2,boton3,boton4;
		var opciones = [solucion,a,b,c];
		var [b1,b2,b3,b4] = asignar_valores();
		[boton1,boton2,boton3,boton4] = [opciones[b1],opciones[b2],opciones[b3],opciones[b4]];
		var botones = [boton1,boton2,boton3,boton4];
		var ver = [m("h5.uk-text-bold.uk-animation-fade.puntos",{"uk-tooltip":"Puzzles resueltos"},"Snaps: "+String(puntos)),m("h2.uk-text-bold.uk-animation-fade",problema)];
		for(var i = 0; i < 4; i++){
			if(botones[i] == solucion){
				ver.push(m(
					"button.uk-button.uk-button-primary.boton-correcto.uk-text-bold.uk-animation-fade.botones",
					{
						onclick:function(){
							sumar_puntos();
							juego.estructura = problemas();
						}
					},
					botones[i]
				));
			}else{
				ver.push(m(
					"button.uk-button.uk-button-primary.boton-incorrecto.uk-text-bold.uk-animation-fade.botones",
					{
						onclick:function(){
							restar_puntos();
							juego.estructura = problemas();
						}
					},
					botones[i]
				));
			}
		}
		ver =
		[
			m("div.menu",
				ver[0],
				m("h5.uk-text-bold.uk-animation-fade.iq",{"uk-tooltip":"Nivel de agilidad"}," IQ: "+String(nivel)+"0"),
				m("span.uk-animation-fade.cerrar",{"uk-icon":"icon:close","onclick":function(){
					if(animacionInterval){
						clearInterval(animacionInterval);
						animacionInterval = null;
					}
					puntos = 0;
					nivel = 1;
					maxima_puntos = 0;
					m.render(pantalla,m(inicio));
				}})
			),
			m("div.interaccion",
				m("center",
					ver[1],
					ver[2],
					ver[3],
					m("br"),
					ver[4],
					ver[5],
					m("div.barra-progreso.uk-animation-fade",
						m("progress#js-progressbar.uk-progress",{max:10,value:10})
					),
					m("button.uk-animation-fade",{"uk-icon":"icon:question","style":"color:MediumSlateBlue"}),
					m("div",{"uk-dropdown":"pos:top-center;mode:click","style":"background:rgba(123,104,238,0.9);color:white;border-radius:5px;font-weight:bold;"},"Cada puzzle resuelto te suma snaps al contador, los que no logres resolver se te restaran, cada 10 snaps aumentas tu IQ")
				)
			)
		];
		return m("div.juego",ver);
	}
}

var inicio = {
	view:function(){
		return m("center",
			m("div.inicio",
				m("span.uk-text-bold.logo","10Snaps"),
				m("div.opciones",
					m("button.uk-button.uk-button-primary.uk-text-bold.botones.b",{"onclick":function(){refrescar()}},"Jugar"),
					m("br"),
					m("button.uk-button.uk-button-primary.uk-text-bold.botones.b","Snaps"),
					m("div",{"uk-dropdown":"pos:top-center;mode:click","style":"background:rgba(123,104,238,0.9);color:white;border-radius:5px;font-weight:bold;"},m("u","Top"),m("br"),"Snaps: "+String(obtener_memoria("snaps")),m("br"),"IQ: "+String(obtener_memoria("iq"))+"0"),
					m("br"),
					m("button.uk-button.uk-button-primary.uk-text-bold.botones.b","Ayuda"),
					m("div",{"uk-dropdown":"pos:top-center;mode:click","style":"background:rgba(123,104,238,0.9);color:white;border-radius:5px;font-weight:bold;"},"Resuelve puzzles matemáticos en 10 segundos, consigue snaps y aumenta tu IQ")
				),
				m("br"),
				m("span.icono-l",{"uk-icon":"icon:mastodon","onclick":function(){link("https://mastodon.social/@boxsay")}}),
				m("span",{"uk-icon":"icon:telegram","onclick":function(){link("https://boxsay.t.me")}}),
				m("span.icono-r",{"uk-icon":"icon:microsoft","onclick":function(){link("https://linkfork.io/kelvin")}})
			)
		);
	}
}

//Espero hasta que los recursos(imagen de fondo + etc) del DOM carguen
window.addEventListener("load",function(){m.render(pantalla,m(inicio))});
