/**
 * Bug 141: the Dashboard's StatTiles (src/dashboard/stat-tiles.js) show a
 * "Could not complete" tile only while a post's latest run failed
 * (`counts.error` above 0), first among the status tiles, linking to Post
 * Reviews filtered by `status=error`. The WordPress-provided externals
 * (components, url) are not installed here: they are mocked.
 */
import { act } from 'react';
import { createRoot } from '@wordpress/element';

import StatTiles from '../../src/dashboard/stat-tiles';

jest.mock( '@wordpress/components', () => ( { Dashicon: () => null } ), {
	virtual: true,
} );
jest.mock(
	'@wordpress/url',
	() => ( {
		addQueryArgs: ( url, args ) =>
			`${ url }?${ new URLSearchParams( args ).toString() }`,
	} ),
	{ virtual: true }
);

const COUNTS = {
	all: 9,
	ship: 2,
	needs_revision: 3,
	major_revision: 1,
	error: 0,
	none: 3,
};

let root;

function render( counts ) {
	document.body.innerHTML = '<div id="root"></div>';
	act( () => {
		root = createRoot( document.getElementById( 'root' ) );
		root.render( <StatTiles average={ 60 } counts={ counts } /> );
	} );
}

/** The status tiles (the Average score tile left out), in order. */
const statusTiles = () =>
	[ ...document.querySelectorAll( '.pqm-tile' ) ]
		.filter( ( tile ) => tile.querySelector( '.pqm-status-badge' ) )
		.map( ( tile ) => ( {
			label: tile.querySelector( '.pqm-status-badge' ).textContent,
			value: tile.querySelector( '.pqm-tile-value' ).textContent,
			href: tile.getAttribute( 'href' ),
		} ) );

beforeAll( () => {
	global.IS_REACT_ACT_ENVIRONMENT = true;
} );

afterEach( () => {
	act( () => root.unmount() );
} );

test( 'no failed post (counts.error 0): no "Could not complete" tile', () => {
	render( COUNTS );

	const labels = statusTiles().map( ( tile ) => tile.label );
	expect( labels ).not.toContain( 'Could not complete' );
	expect( labels ).toHaveLength( 4 );
} );

test( 'failed posts (counts.error 2): the tile leads the status tiles, count 2, linking to status=error', () => {
	render( { ...COUNTS, all: 11, error: 2 } );

	const [ first ] = statusTiles();
	expect( first.label ).toBe( 'Could not complete' );
	expect( first.value ).toBe( '2' );
	expect( first.href ).toBe(
		'admin.php?page=postquality-posts&status=error'
	);
	expect( statusTiles() ).toHaveLength( 5 );
} );
