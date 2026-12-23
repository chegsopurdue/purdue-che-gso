import prefix from './prefix'

/**
 * Builds a gallery from a folder in public/images/.
 *   photos('social', [['coffee-1.JPEG', 'What the photo shows'], ...])
 * The description is read aloud to visitors who cannot see the photo.
 */
export const photos = (folder, list) =>
  list.map(([file, alt]) => ({ src: `${prefix}/images/${folder}/${file}`, alt }))
