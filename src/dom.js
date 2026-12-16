function createElementStub( onVisibility ) {

	const style = new Proxy( { visibility: '', display: '' }, {

		set( target, property, value ) {

			if ( Object.hasOwn( target, property ) === false ) {

				throw new Error( `lil-gui: style.${ String( property ) } is not supported` );

			}

			target[ property ] = value;
			onVisibility( target.visibility !== 'hidden' && target.display !== 'none' );

			return true;

		}

	} );

	return { style };

}

export { createElementStub };
