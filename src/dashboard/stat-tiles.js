/**
 * StatTiles (story 5.6) — the Dashboard's tiles mirror the Post Reviews
 * chips (owner decision 2026-10-05): each status tile opens exactly one
 * chip (`?status=…`) and shows that chip's number from the same `counts`
 * block, so tile and chip agree by construction. The Average score tile
 * opens the list sorted by score, lowest first.
 */
import { __ } from '@wordpress/i18n';
import { addQueryArgs } from '@wordpress/url';

import { STATUS_NONE } from '../kit/copy';
import StatusBadge from '../kit/status-badge';

/** Most urgent first, like the queue: a failed run leads (bug 141). */
const STATUS_TILES = [
	'error',
	'major_revision',
	'needs_revision',
	STATUS_NONE,
	'ship',
];

/**
 * Relative to wp-admin/admin.php, where the Dashboard lives.
 *
 * @param {Object} args Post Reviews query args, e.g. `{ status: 'ship' }`.
 * @return {string} Post Reviews URL.
 */
function postReviewsUrl( args ) {
	return addQueryArgs( 'admin.php', { page: 'postquality-posts', ...args } );
}

/**
 * Bug 141 (owner, 2026-12-10): the "Could not complete" tile shows only
 * while a post's latest run failed. Its label is the error StatusBadge,
 * so it carries that badge's tone.
 *
 * @param {Object|null} counts The `counts` block of GET /posts.
 * @return {(status: string) => boolean} Filter callback over STATUS_TILES.
 */
function tileShown( counts ) {
	return ( status ) =>
		'error' !== status || ( !! counts && counts.error > 0 );
}

/**
 * @param {Object}      props
 * @param {number|null} props.average Average score, null without analyzed posts.
 * @param {Object|null} props.counts  The `counts` block of GET /posts.
 */
export default function StatTiles( { average, counts } ) {
	return (
		<div className="pqm-tiles">
			<a
				className="pqm-tile"
				href={ postReviewsUrl( { orderby: 'score', order: 'asc' } ) }
			>
				<span className="pqm-tile-label">
					{ __( 'Average score', 'postquality' ) }
				</span>
				<span className="pqm-tile-value">
					{ average === null || average === undefined
						? '—'
						: average }
				</span>
			</a>
			{ STATUS_TILES.filter( tileShown( counts ) ).map( ( status ) => (
				<a
					key={ status }
					className="pqm-tile"
					href={ postReviewsUrl( { status } ) }
				>
					<span className="pqm-tile-label">
						<StatusBadge status={ status } />
					</span>
					<span className="pqm-tile-value">
						{ counts ? counts[ status ] : '—' }
					</span>
				</a>
			) ) }
		</div>
	);
}
