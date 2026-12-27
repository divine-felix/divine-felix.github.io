/* Sunwise: the sun, the gallery, the full-screen pictures and the enquiry form. No libraries. */
( () => {
	const $ = ( s, el = document ) => el.querySelector( s );
	const $$ = ( s, el = document ) => [ ...el.querySelectorAll( s ) ];
	const calm = matchMedia( '(prefers-reduced-motion: reduce)' );
	const clamp = ( n, a, b ) => Math.min( b, Math.max( a, n ) );
	const say = ( t ) => {
		const mins = Math.round( ( t * 60 ) / 5 ) * 5;
		const h = Math.floor( mins / 60 );
		return `${ h % 12 || 12 }:${ String( mins % 60 ).padStart( 2, '0' ) } ${ h % 24 < 12 ? 'am' : 'pm' }`;
	};
	const rgb = ( hex ) => [ 1, 3, 5 ].map( ( i ) => parseInt( hex.slice( i, i + 2 ), 16 ) );
	const light = ( c ) => c.map( ( v ) => ( ( v /= 255 ) <= 0.04045 ? v / 12.92 : ( ( v + 0.055 ) / 1.055 ) ** 2.4 ) ).reduce( ( s, v, i ) => s + v * [ 0.2126, 0.7152, 0.0722 ][ i ], 0 );
	const blend = ( a, b, k ) => `rgb(${ rgb( a ).map( ( v, i ) => Math.round( v + ( rgb( b )[ i ] - v ) * k ) ).join( ' ' ) })`;

	/* ------------------------------------------------ a room through the day */
	function hours( el ) {
		const sets = JSON.parse( el.dataset.hours );
		const room = $( '.hours__room', el );
		const still = $( '.hours__still', el );
		const sun = $( '.hours__sun', el );
		const time = $( '.hours__time', el );
		const note = $( '.hours__note', el );
		const now = $( '.hours__now', el );
		const upright = matchMedia( '(max-aspect-ratio: 4/5)' );
		const min = +sun.min;
		const max = +sun.max;
		let frames = [];
		let at = +sun.value;
		let moving = 0;

		const layers = document.createElement( 'div' );
		layers.className = 'hours__layers';
		layers.setAttribute( 'aria-hidden', 'true' );
		still.after( layers );

		function build() {
			const list = upright.matches ? sets.tall : sets.wide;
			layers.replaceChildren();
			frames = list.map( ( f ) => ( { ...f, img: new Image(), ready: false } ) );
			frames.forEach( ( f ) => {
				f.img.alt = '';
				f.img.decoding = 'async';
				f.img.style.opacity = 0;
				f.img.style.visibility = 'hidden';
				layers.append( f.img );
			} );
			load();
		}
		/* the picture on screen first, then its neighbours, then the rest */
		async function load() {
			const mine = frames;
			const queue = [ ...frames ].sort( ( a, b ) => Math.abs( a.at - at ) - Math.abs( b.at - at ) );
			for ( let i = 0; i < queue.length; i += 3 ) {
				await Promise.all(
					queue.slice( i, i + 3 ).map( async ( f ) => {
						f.img.src = f.src;
						await f.img.decode().catch( () => {} );
						f.ready = f.img.naturalWidth > 0;
					} )
				);
				if ( mine !== frames ) return;
				paint();
			}
			el.classList.add( 'is-ready' );
		}
		function paint() {
			const ready = frames.filter( ( f ) => f.ready );
			const i = Math.max( 0, frames.findLastIndex( ( f ) => f.at <= at + 1e-6 ) );
			const a = frames[ i ];
			const b = frames[ Math.min( i + 1, frames.length - 1 ) ];
			const k = a === b ? 0 : clamp( ( at - a.at ) / ( b.at - a.at ), 0, 1 );
			const wall = blend( a.wall, b.wall, k );
			document.documentElement.style.setProperty( '--hour', wall );
			el.style.setProperty( '--hour', wall );
			/* when dark words would be hard to read on the wall, it is evening and they turn light */
			document.documentElement.classList.toggle( 'is-evening', light( wall.match( /\d+/g ).map( Number ) ) < 0.24 );
			el.style.setProperty( '--at', ( at - min ) / ( max - min ) );
			document.documentElement.style.setProperty( '--day', ( at - min ) / ( max - min ) );
			if ( ready.length ) {
				const low = ready.findLast( ( f ) => f.at <= at + 1e-6 ) || ready[ 0 ];
				const high = ready.find( ( f ) => f.at > at + 1e-6 ) || low;
				const mix = low === high ? 0 : ( at - low.at ) / ( high.at - low.at );
				frames.forEach( ( f ) => {
					/* only the two pictures in use are drawn, which keeps dragging smooth on small phones */
					const o = f === low ? 1 : f === high ? mix : 0;
					f.img.style.opacity = o;
					f.img.style.visibility = o ? 'visible' : 'hidden';
					f.img.style.zIndex = f === high ? 2 : f === low ? 1 : 0;
				} );
			}
			const words = say( at );
			if ( time.textContent !== words ) time.textContent = words;
			const line = ( k < 0.5 ? a : b ).note;
			if ( line && note.textContent !== line ) note.textContent = line;
			sun.setAttribute( 'aria-valuetext', `${ words }. ${ line }` );
		}
		function set( t ) {
			at = clamp( t, min, max );
			sun.value = at;
			paint();
		}
		function glide( to, ms ) {
			cancelAnimationFrame( moving );
			const from = at;
			if ( calm.matches || document.hidden ) return set( to );
			let t0;
			const step = ( t ) => {
				t0 ??= t;
				const p = clamp( ( t - t0 ) / ms, 0, 1 );
				const e = p < 0.5 ? 2 * p * p : 1 - ( -2 * p + 2 ) ** 2 / 2;
				set( from + ( to - from ) * e );
				if ( p < 1 ) moving = requestAnimationFrame( step );
			};
			moving = requestAnimationFrame( step );
		}
		const mine = () => {
			const d = new Date();
			const t = d.getHours() + d.getMinutes() / 60;
			return t < 4 ? max : clamp( t, min, max );
		};

		sun.addEventListener( 'input', () => {
			cancelAnimationFrame( moving );
			at = +sun.value;
			paint();
			now.hidden = Math.abs( at - mine() ) < 0.4;
		} );
		/* arrow keys move a quarter of an hour, page keys two hours */
		sun.addEventListener( 'keydown', ( e ) => {
			const by = { ArrowRight: 0.25, ArrowUp: 0.25, ArrowLeft: -0.25, ArrowDown: -0.25, PageUp: 2, PageDown: -2 }[ e.key ];
			if ( ! by ) return;
			e.preventDefault();
			set( Math.round( ( at + by ) * 4 ) / 4 );
			sun.dispatchEvent( new Event( 'input' ) );
		} );
		now.addEventListener( 'click', () => {
			now.hidden = true;
			glide( mine(), 1400 );
			sun.focus( { preventScroll: true } );
		} );
		upright.addEventListener( 'change', build );

		/* it opens at dawn and comes round to the hour it is where you are */
		const target = mine();
		if ( calm.matches ) at = target;
		build();
		paint();
		if ( ! calm.matches ) {
			const wait = setInterval( () => {
				if ( ! el.classList.contains( 'is-ready' ) ) return;
				clearInterval( wait );
				if ( +sun.value === +sun.defaultValue ) glide( target, 700 + 220 * Math.abs( target - at ) );
			}, 120 );
		}
	}

	/* ------------------------------------------------ pictures, full screen */
	let box;
	function openPictures( list, start ) {
		if ( ! box ) {
			box = document.createElement( 'dialog' );
			box.className = 'big';
			box.setAttribute( 'aria-label', 'Pictures' );
			box.innerHTML = `<img alt=""><p class="big__words"><span class="big__name"></span><span class="big__count"></span><a class="big__link">See the whole room</a></p>
				<button class="big__back" type="button" aria-label="Previous picture"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg></button>
				<button class="big__on" type="button" aria-label="Next picture"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4 8 8-8 8"/></svg></button>
				<button class="big__close" type="button">Close</button>`;
			document.body.append( box );
			$( '.big__close', box ).onclick = () => box.close();
			$( '.big__back', box ).onclick = () => box.go( -1 );
			$( '.big__on', box ).onclick = () => box.go( 1 );
			box.addEventListener( 'click', ( e ) => e.target === box && box.close() );
			box.addEventListener( 'keydown', ( e ) => {
				if ( e.key === 'ArrowRight' ) box.go( 1 );
				if ( e.key === 'ArrowLeft' ) box.go( -1 );
			} );
			let x = null;
			box.addEventListener( 'pointerdown', ( e ) => ( x = e.clientX ) );
			box.addEventListener( 'pointerup', ( e ) => {
				if ( x !== null && Math.abs( e.clientX - x ) > 50 ) box.go( e.clientX < x ? 1 : -1 );
				x = null;
			} );
		}
		let i = start;
		const show = () => {
			const it = list[ i ];
			const img = $( 'img', box );
			img.src = it.src;
			img.alt = it.alt;
			$( '.big__name', box ).textContent = it.name;
			$( '.big__count', box ).textContent = `${ i + 1 } of ${ list.length }`;
			$( '.big__link', box ).hidden = ! it.link;
			if ( it.link ) $( '.big__link', box ).href = it.link;
			[ 1, -1 ].forEach( ( d ) => ( new Image().src = list[ ( i + d + list.length ) % list.length ].src ) );
		};
		box.go = ( d ) => {
			i = ( i + d + list.length ) % list.length;
			show();
		};
		const from = document.activeElement;
		box.onclose = () => from?.focus?.( { preventScroll: true } );
		show();
		box.showModal();
		$( '.big__on', box ).focus();
	}

	/* ------------------------------------------------ the gallery */
	function wall( el ) {
		const pictures = $( '.wall__pictures', el );
		const list = $( '.wall__list', el );
		const count = $( '.wall__count', el );
		const kinds = $$( '[data-kind]', $( '.wall__kinds', el ) );
		const views = $$( '[data-view]', el );
		const state = { kind: '', view: 'pictures' };
		const known = kinds.map( ( b ) => b.dataset.kind );
		const read = () => {
			const q = new URLSearchParams( location.search );
			state.kind = known.includes( q.get( 'for' ) ) ? q.get( 'for' ) : '';
			state.view = q.get( 'as' ) === 'list' ? 'list' : 'pictures';
		};
		function draw() {
			const items = $$( 'li[data-kind]', el );
			items.forEach( ( li ) => ( li.hidden = !! state.kind && li.dataset.kind !== state.kind ) );
			kinds.forEach( ( b ) => b.setAttribute( 'aria-pressed', b.dataset.kind === state.kind ) );
			views.forEach( ( b ) => b.setAttribute( 'aria-pressed', b.dataset.view === state.view ) );
			pictures.hidden = state.view !== 'pictures';
			list.hidden = state.view !== 'list';
			const n = $$( 'li:not([hidden])', state.view === 'list' ? list : pictures ).length;
			count.textContent = state.view === 'list' ? `${ n } ${ n === 1 ? 'room' : 'rooms' }` : `${ n } ${ n === 1 ? 'picture' : 'pictures' }`;
		}
		function change( next ) {
			Object.assign( state, next );
			const q = new URLSearchParams();
			if ( state.kind ) q.set( 'for', state.kind );
			if ( state.view === 'list' ) q.set( 'as', 'list' );
			history.replaceState( null, '', q.size ? `?${ q }` : location.pathname );
			if ( document.startViewTransition && ! calm.matches ) document.startViewTransition( draw );
			else draw();
		}
		kinds.forEach( ( b ) => b.addEventListener( 'click', () => change( { kind: b.dataset.kind } ) ) );
		views.forEach( ( b ) => b.addEventListener( 'click', () => change( { view: b.dataset.view } ) ) );
		pictures.addEventListener( 'click', ( e ) => {
			const a = e.target.closest( 'a' );
			if ( ! a || e.metaKey || e.ctrlKey || e.shiftKey ) return;
			e.preventDefault();
			const shown = $$( 'li:not([hidden]) a', pictures );
			openPictures( shown.map( ( s ) => ( { src: s.dataset.full, alt: $( 'img', s ).alt, name: s.dataset.room, link: s.href } ) ), shown.indexOf( a ) );
		} );
		read();
		draw();
	}

	/* pictures inside a room open the same way */
	function roomGallery() {
		const imgs = $$( '.single-room .wp-block-gallery img' );
		if ( ! imgs.length ) return;
		const name = $( '.opening h1' )?.textContent || '';
		const list = imgs.map( ( i ) => ( { src: i.dataset.full || i.currentSrc || i.src, alt: i.alt, name } ) );
		imgs.forEach( ( img, n ) => {
			img.tabIndex = 0;
			img.setAttribute( 'role', 'button' );
			img.setAttribute( 'aria-label', `Open picture: ${ img.alt }` );
			const open = () => openPictures( list.map( ( l, k ) => ( { ...l, src: imgs[ k ].src } ) ), n );
			img.addEventListener( 'click', open );
			img.addEventListener( 'keydown', ( e ) => {
				if ( e.key === 'Enter' || e.key === ' ' ) {
					e.preventDefault();
					open();
				}
			} );
		} );
	}

	/* ------------------------------------------------ the enquiry form */
	function ask( form ) {
		const url = form.dataset.ask;
		const hour = $( '#ask-hour', form );
		const clock = $( '.ask__clock', form );
		const status = $( '.ask__status', form );
		const button = $( 'button[type=submit]', form );
		const tell = () => {
			const t = +hour.value;
			clock.textContent = say( t );
			hour.setAttribute( 'aria-valuetext', say( t ) );
			form.hour.value = `${ String( Math.floor( t ) ).padStart( 2, '0' ) }:${ String( Math.round( ( t % 1 ) * 60 ) ).padStart( 2, '0' ) }`;
			form.style.setProperty( '--p', ( t - hour.min ) / ( hour.max - hour.min ) );
		};
		hour.addEventListener( 'input', tell );
		tell();

		const wrong = ( name, words ) => {
			const field = form.elements[ name ];
			$( `#ask-${ name }-error`, form ).textContent = words || '';
			field.toggleAttribute( 'aria-invalid', !! words );
			if ( words ) field.setAttribute( 'aria-invalid', 'true' );
		};
		const check = {
			name: ( v ) => ( v.trim() ? '' : 'Tell us what to call you.' ),
			email: ( v ) => ( /^\S+@\S+\.\S{2,}$/.test( v.trim() ) ? '' : 'We need an email address that works, like name@example.com.' ),
			note: ( v ) => ( v.length > 4000 ? 'That is a little long. Keep it under 4,000 letters and we can talk about the rest.' : '' ),
		};
		Object.keys( check ).forEach( ( name ) => {
			const field = form.elements[ name ];
			field.addEventListener( 'blur', () => field.value && wrong( name, check[ name ]( field.value ) ) );
			field.addEventListener( 'input', () => field.hasAttribute( 'aria-invalid' ) && wrong( name, check[ name ]( field.value ) ) );
		} );
		const thank = ( name, words ) => {
			const card = $( '.ask__thanks', form );
			$( 'h2', card ).textContent = `Thank you, ${ name }.`;
			$( 'p', card ).textContent = words;
			form.classList.add( 'is-sent' );
			card.hidden = false;
			card.focus();
			card.scrollIntoView( { block: 'center', behavior: calm.matches ? 'auto' : 'smooth' } );
		};
		form.addEventListener( 'submit', async ( e ) => {
			e.preventDefault();
			const data = Object.fromEntries( new FormData( form ) );
			let first;
			Object.keys( check ).forEach( ( name ) => {
				const words = check[ name ]( data[ name ] );
				wrong( name, words );
				if ( words ) first ??= form.elements[ name ];
			} );
			if ( first ) return first.focus();
			const name = data.name.trim().split( /\s+/ )[ 0 ];
			const room = data.room.toLowerCase();
			const when = say( +hour.value );
			if ( ! url ) {
				return thank( name, `On the working site your note about the ${ room } at ${ when } would now be with the studio. This is a sample, so nothing was sent or kept.` );
			}
			button.disabled = true;
			status.textContent = 'Sending your note';
			try {
				const res = await fetch( url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify( data ) } );
				const out = await res.json();
				if ( out.errors ) {
					Object.entries( out.errors ).forEach( ( [ k, v ] ) => wrong( k, v ) );
					form.elements[ Object.keys( out.errors )[ 0 ] ]?.focus();
					status.textContent = '';
				} else if ( out.ok ) {
					status.textContent = '';
					thank( name, `We have your note about the ${ room } at ${ when }. We answer within two working days, and the first visit is at that hour.` );
				} else status.textContent = out.message || 'That did not send. Please try again.';
			} catch {
				status.textContent = 'That did not send. Check your connection and try again. Your words are still here.';
			}
			button.disabled = false;
		} );
	}

	$$( '[data-hours]' ).forEach( hours );
	$$( '[data-wall]' ).forEach( wall );
	$$( '[data-ask]' ).forEach( ask );
	roomGallery();
} )();
