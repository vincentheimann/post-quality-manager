/**
 * Bug 141: the Dashboard's "You are all set — run your first review."
 * notice (src/dashboard.js) shows only before any run was made (owner,
 * 2026-12-10). A site whose every run failed (a bad API key) has made
 * runs: it gets the "Could not complete" tile, not the onboarding notice.
 * Bug 144: one first-run message — while GET /dashboard says the yellow
 * welcome notice prints above the app (`setup_attention`), this one stays away.
 * The WordPress-provided externals (api-fetch, components, url) are not
 * installed here: they are mocked.
 */
import { act } from 'react';
import { createRoot } from '@wordpress/element';
import apiFetch from '@wordpress/api-fetch';

import Dashboard from '../../src/dashboard';

jest.mock( '@wordpress/api-fetch', () => jest.fn(), { virtual: true } );
jest.mock(
	'@wordpress/components',
	() => {
		const box =
			( name ) =>
			( { className, children } ) => (
				<div className={ `mock-${ name } ${ className || '' }` }>
					{ children }
				</div>
			);
		return {
			Button: ( { children, isBusy, variant, ...props } ) => (
				<button { ...props }>{ children }</button>
			),
			Card: box( 'card' ),
			CardBody: box( 'card-body' ),
			CardHeader: box( 'card-header' ),
			Dashicon: () => null,
			Notice: ( { status, children } ) => (
				<div className={ 'mock-notice-' + status }>{ children }</div>
			),
			RadioControl: () => null,
			SnackbarList: () => null,
			Spinner: () => null,
			TextareaControl: () => null,
		};
	},
	{ virtual: true }
);
jest.mock(
	'@wordpress/url',
	() => ( {
		addQueryArgs: ( url, args ) =>
			`${ url }?${ new URLSearchParams( args ).toString() }`,
	} ),
	{ virtual: true }
);

const VIEWER = {
	can_trigger: true,
	quota: null,
	gated_commands: [],
	hidden_commands: [],
	connected: true,
	can_manage_settings: true,
};

/**
 * One queue row, as GET /posts?orderby=priority lists it.
 *
 * @param {number} id     Post ID.
 * @param {Object} values Fields to change.
 * @return {Object} Queue item.
 */
const row = ( id, values ) => ( {
	post_id: id,
	title: `Post ${ id }`,
	edit_link: `/wp-admin/post.php?post=${ id }&action=edit`,
	latest_score: null,
	latest_status: '',
	latest_reviewed_display: '',
	in_flight: [],
	can_read: true,
	...values,
} );

let root;

/**
 * Mount the Dashboard with the given queue items and counts block.
 *
 * @param {Array}  items  GET /posts items.
 * @param {Object} counts Its counts block.
 * @param {Object} dash   GET /dashboard fields to change.
 */
async function mount( items, counts, dash = {} ) {
	document.body.innerHTML = '<div id="root"></div>';
	apiFetch.mockReset();
	apiFetch.mockImplementation( ( { path } ) =>
		Promise.resolve(
			path.startsWith( '/post-quality/v1/dashboard' )
				? {
						average_score: null,
						trend: [],
						connected: true,
						can_manage_settings: true,
						setup_attention: false,
						cron_nudge: false,
						feedback: { dismissed: true, environment: [] },
						...dash,
					}
				: {
						items,
						total: items.length,
						pages: 1,
						counts,
						viewer: VIEWER,
					}
		)
	);
	root = createRoot( document.getElementById( 'root' ) );
	await act( async () => {
		root.render( <Dashboard /> );
	} );
	for ( let i = 0; i < 3; i++ ) {
		await act( async () => {
			await new Promise( ( resolve ) => setTimeout( resolve, 0 ) );
		} );
	}
}

const ONBOARDING = 'You are all set — run your first review.';

beforeAll( () => {
	global.IS_REACT_ACT_ENVIRONMENT = true;
} );

afterEach( () => {
	act( () => root.unmount() );
} );

test( 'nothing run yet: the onboarding notice shows', async () => {
	await mount( [ row( 1 ), row( 2 ) ], {
		all: 2,
		ship: 0,
		needs_revision: 0,
		major_revision: 0,
		error: 0,
		none: 2,
	} );

	expect( document.body.textContent ).toContain( ONBOARDING );
} );

test( 'every run failed (bug 141): no onboarding notice, the "Could not complete" tile instead', async () => {
	const failed = { latest_status: 'error', latest_reviewed_display: 'x' };
	await mount( [ row( 1, failed ), row( 2, failed ) ], {
		all: 2,
		ship: 0,
		needs_revision: 0,
		major_revision: 0,
		error: 2,
		none: 0,
	} );

	expect( document.body.textContent ).not.toContain( ONBOARDING );
	expect( document.querySelector( '.pqm-tiles' ).textContent ).toContain(
		'Could not complete'
	);
} );

const NOTHING_RUN = {
	all: 2,
	ship: 0,
	needs_revision: 0,
	major_revision: 0,
	error: 0,
	none: 2,
};

test( 'bug 144: the workflow needs attention (setup_attention): the yellow notice above the app is the one first-run message, no onboarding notice', async () => {
	await mount( [ row( 1 ), row( 2 ) ], NOTHING_RUN, {
		setup_attention: true,
	} );

	expect( document.body.textContent ).not.toContain( ONBOARDING );
	expect( document.querySelector( '.mock-notice-info' ) ).toBeNull();
} );

test( 'bug 144: the Free variant on Pro (setup_attention false, nothing run): the onboarding notice shows', async () => {
	await mount( [ row( 1 ), row( 2 ) ], NOTHING_RUN, {
		setup_attention: false,
	} );

	expect( document.body.textContent ).toContain( ONBOARDING );
} );
