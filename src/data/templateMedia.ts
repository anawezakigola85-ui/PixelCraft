/**
 * Real, licensed artwork for every template.
 *
 * Photos and videos come from Wikimedia Commons and Openverse (Flickr /
 * rawpixel). Every entry keeps its creator, licence and source page so the
 * attribution travels with the template. All URLs were CORS-checked so they
 * render in the gallery, the Studio canvas and project cards.
 */

import type { TemplateMedia } from '../lib/types'

const CC0 = 'https://creativecommons.org/publicdomain/zero/1.0/'
const CC_BY_2 = 'https://creativecommons.org/licenses/by/2.0/'
const CC_BY_3 = 'https://creativecommons.org/licenses/by/3.0/'
const CC_BY_SA_2 = 'https://creativecommons.org/licenses/by-sa/2.0/'
const CC_BY_SA_3 = 'https://creativecommons.org/licenses/by-sa/3.0/'
const CC_BY_SA_4 = 'https://creativecommons.org/licenses/by-sa/4.0/'
const PUBLIC_DOMAIN = 'https://creativecommons.org/publicdomain/mark/1.0/'

function commonsPage(file: string) {
  return `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file).replace(/%20/g, '_')}`
}

/** A Wikimedia Commons photo at gallery-friendly width. */
function photo(
  path: string,
  file: string,
  title: string,
  creator: string,
  license: string,
  licenseUrl: string,
): TemplateMedia {
  return {
    kind: 'image',
    src: `https://thumb.wikimedia.org/wikipedia/commons/thumb/${path}/${file}/960px-${file}`,
    title,
    creator,
    license,
    licenseUrl,
    sourceUrl: commonsPage(file),
  }
}

/** A Wikimedia Commons WebM/OGV clip plus its real poster frame. */
function clip(
  pathAndFile: string,
  posterPath: string,
  videoFile: string,
  title: string,
  creator: string,
  license: string,
  licenseUrl: string,
): TemplateMedia {
  return {
    kind: 'video',
    src: `https://upload.wikimedia.org/wikipedia/commons/transcoded/${pathAndFile}`,
    poster: `https://thumb.wikimedia.org/wikipedia/commons/thumb/${posterPath}/${videoFile}/960px-${videoFile}.jpg`,
    title,
    creator,
    license,
    licenseUrl,
    sourceUrl: commonsPage(videoFile),
  }
}

/** Flickr / rawpixel images indexed through Openverse. */
function external(
  src: string,
  title: string,
  creator: string,
  license: string,
  licenseUrl: string,
  sourceUrl: string,
): TemplateMedia {
  return { kind: 'image', src, title, creator, license, licenseUrl, sourceUrl }
}

const flickrPage = (id: string) => `https://www.flickr.com/photo.gne?id=${id}`

/**
 * The complete media catalogue. Keys are semantic, so the resolver below can
 * reuse one photo for several related templates.
 */
export const TEMPLATE_MEDIA_CATALOG: Record<string, TemplateMedia> = {
  coffee: photo(
    '4/41', 'Coffee%2C_Chemex%2C_and_book_%28Unsplash%29.jpg',
    'Coffee, Chemex and a book', 'Andrei Bocan', 'CC0', CC0,
  ),
  cafe: photo(
    '6/67', 'Busy_people_at_a_coffee_shop_%28Unsplash%29.jpg',
    'Busy people at a coffee shop', 'Tim Gouw', 'CC0', CC0,
  ),
  city: photo(
    '0/06', 'Bleak_city_street_%28Unsplash%29.jpg',
    'Bleak city street', 'Anthony Indraus', 'CC0', CC0,
  ),
  citynight: photo(
    'f/f7', 'City_night_lights._%28Unsplash%29.jpg',
    'City night lights', 'Arkady Lifshits', 'CC0', CC0,
  ),
  nature: photo(
    '0/06', 'Green_coniferous_forest_%28Unsplash%29.jpg',
    'Green coniferous forest', 'Brownie', 'CC0', CC0,
  ),
  mountains: photo(
    '0/01', 'Alone_in_the_unspoilt_wilderness_%28Unsplash%29.jpg',
    'Alone in the unspoilt wilderness', 'David Marcu', 'CC0', CC0,
  ),
  beach: photo(
    '1/1d', 'Tropical_Tulum_coast_%28Unsplash%29.jpg',
    'Tropical Tulum coast', 'Nirzar Pangarkar', 'CC0', CC0,
  ),
  sunset: photo(
    '1/1a', 'IPhone_beach_sunset._%28Unsplash%29.jpg',
    'Beach sunset', 'Jonathan Pendleton', 'CC0', CC0,
  ),
  travel: photo(
    'd/d3', 'Mountainous_train_ride_%28Unsplash%29.jpg',
    'Mountainous train ride', 'Joe Mania', 'CC0', CC0,
  ),
  cat: photo(
    '1/1d', 'My_Cat_%28Unsplash%29.jpg',
    'My cat', 'Marko Blazevic', 'CC0', CC0,
  ),
  recipe: photo(
    '4/47', 'Chef%27s_Station_%28Unsplash%29.jpg',
    "Chef's station", 'Todd Quackenbush', 'CC0', CC0,
  ),
  mealprep: photo(
    '7/71', 'Healthy_Lentil_Salad_%28Unsplash%29.jpg',
    'Healthy lentil salad', 'James Sutton', 'CC0', CC0,
  ),
  fitness: photo(
    'a/ae', 'World_Gym_workout_%28Unsplash%29.jpg',
    'Gym workout', 'Scott Webb', 'CC0', CC0,
  ),
  yoga: photo(
    'c/c1', 'Yoga_in_the_beach_%28Unsplash%29.jpg',
    'Yoga on the beach', 'bady qb', 'CC0', CC0,
  ),
  books: photo(
    '0/04', 'Old_books_on_bookshelf._%28Unsplash%29.jpg',
    'Old books on a bookshelf', 'Clem Onojeghuo', 'CC0', CC0,
  ),
  desk: photo(
    'c/cc', 'Desk_Setup_%28Unsplash%29.jpg',
    'Desk setup', 'Luke Chesser', 'CC0', CC0,
  ),
  fashion: photo(
    '1/15', 'Men%27s_Fall_Fashion_%28Unsplash%29.jpg',
    "Men's fall fashion", 'Redd Angelo', 'CC0', CC0,
  ),
  shoes: photo(
    'e/e9', 'Sneakers_on_black_cubes_%28Unsplash%29.jpg',
    'Sneakers on black cubes', 'Tom Sodoge', 'CC0', CC0,
  ),
  shopping: photo(
    'a/ab', 'Woman_shopping_car_%28Unsplash%29.jpg',
    'Woman with a shopping cart', 'freestocks.org', 'CC0', CC0,
  ),
  business: photo(
    '4/48', 'Rawpixel.com_2017-06-02_%28Unsplash%29.jpg',
    'Business team meeting', 'rawpixel.com', 'CC0', CC0,
  ),
  office: photo(
    'd/da', 'Chairs_in_a_meeting_room_%28Unsplash%29.jpg',
    'Chairs in a meeting room', 'Breather', 'CC0', CC0,
  ),
  restaurant: photo(
    '3/3b', 'Interior_of_a_restaurant_%28Unsplash%29.jpg',
    'Restaurant interior', 'Zeny Rosalina', 'CC0', CC0,
  ),
  wedding: photo(
    '5/55', 'Wedding_couple_on_a_footbridge_%28Unsplash%29.jpg',
    'Wedding couple on a footbridge', 'Scott Webb', 'CC0', CC0,
  ),
  birthday: photo(
    'c/c3', 'Colorful_Cake_%28Unsplash%29.jpg',
    'Colorful birthday cake', 'Annie Spratt', 'CC0', CC0,
  ),
  concert: photo(
    'd/d3', 'Smoke_and_light_beams_%28Unsplash%29.jpg',
    'Smoke and light beams on stage', 'Daniel Robert', 'CC0', CC0,
  ),
  dance: photo(
    '7/71', 'Ballet_dancer_and_powder_%28Unsplash%29.jpg',
    'Ballet dancer and powder', 'Miguel Salgado', 'CC0', CC0,
  ),
  art: photo(
    'a/aa', 'Abstract_spiral_pattern_%28Unsplash%29.jpg',
    'Abstract spiral pattern', 'Samuel Zeller', 'CC0', CC0,
  ),
  portrait: photo(
    '1/16', 'Brunette_woman_portrait_%28Unsplash%29.jpg',
    'Brunette woman portrait', 'Christopher Campbell', 'CC0', CC0,
  ),
  clothes: photo(
    'f/f4', 'Wardrobe_%28Unsplash%29.jpg',
    'Wardrobe', 'Alexandra Gorn', 'CC0', CC0,
  ),
  minimal: photo(
    '7/79', 'Minimalist_office_decor_at_1540_7th_St_%28Unsplash%29.jpg',
    'Minimalist office decor', 'Breather', 'CC0', CC0,
  ),
  ocean: photo(
    '4/41', 'Ocean_wave_on_beach_%28Unsplash%29.jpg',
    'Ocean wave on a beach', 'Israel Sundseth', 'CC0', CC0,
  ),
  sky: photo(
    '9/91', 'London_wedding_blue_sky_clouds_%28Unsplash%29.jpg',
    'Blue sky and clouds', 'Scott Webb', 'CC0', CC0,
  ),
  train: photo(
    'd/d7', 'Train_station_in_red_and_gray_%28Unsplash%29.jpg',
    'Train station in red and grey', 'Alex Sorto', 'CC0', CC0,
  ),
  airport: photo(
    '5/5f', 'Travel_to_Tokyo_%28Unsplash%29.jpg',
    'Travel to Tokyo', 'Harry Knight', 'CC0', CC0,
  ),
  pool: photo(
    'a/a4', 'Man_in_a_swimming_pool_%28Unsplash%29.jpg',
    'Man in a swimming pool', 'Jason Briscoe', 'CC0', CC0,
  ),
  camera: photo(
    '9/92', 'Vintage_black_kodak_camera_%28Unsplash%29.jpg',
    'Vintage Kodak camera', 'Grant McCurdy', 'CC0', CC0,
  ),
  market: photo(
    '2/21', 'Fish_at_the_Market_%28Unsplash%29.jpg',
    'Fish at the market', 'Jakub Kapusnak', 'CC0', CC0,
  ),
  citywalk: photo(
    '0/05', 'Backpacking_in_a_busy_city_%28Unsplash%29.jpg',
    'Backpacking in a busy city', 'Steven Lewis', 'CC0', CC0,
  ),
  festival: photo(
    'a/a1', 'Perfect_Day_at_Coachella_%28Unsplash%29.jpg',
    'Perfect day at Coachella', 'Eric Ward', 'CC0', CC0,
  ),
  workspace: photo(
    '7/79', 'Laptop_on_a_desk_%28Unsplash%29.jpg',
    'Laptop on a desk', 'Aleksi Tappura', 'CC0', CC0,
  ),
  chart: photo(
    '6/6d', 'Discussing_business_strategy_%28Unsplash%29.jpg',
    'Discussing business strategy', 'rawpixel.com', 'CC0', CC0,
  ),
  code: photo(
    '3/36', 'Laptop_coding_programs_%28Unsplash%29.jpg',
    'Laptop coding programs', 'Tirza van Dijk', 'CC0', CC0,
  ),
  dog: external(
    'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL3B4NjU0ODUxLWltYWdlLWt3dnY4eXJzLmpwZw.jpg',
    'Happy dog portrait', 'Rawpixel', 'CC0', CC0, 'https://www.rawpixel.com/',
  ),
  food: external(
    'https://live.staticflickr.com/7636/16947295386_5be1de428d_b.jpg',
    'Fresh food on a table', 'jeffreyw', 'CC BY 2.0', CC_BY_2, flickrPage('16947295386'),
  ),
  study: external(
    'https://live.staticflickr.com/65535/54597735878_3051f8b7da_b.jpg',
    'Study desk with notes', 'nenadstojkovicart', 'CC BY 2.0', CC_BY_2, flickrPage('54597735878'),
  ),
  skincare: external(
    'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL2ZyaHlnaWVuZV9jbGVhbmxpbmVzc19za2luY2FyZV84NzA3NjMtaW1hZ2Uta3oyZTQ4amguanBn.jpg',
    'Skincare routine', 'Rawpixel', 'CC0', CC0, 'https://www.rawpixel.com/',
  ),
  makeup: external(
    'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvaXMxNTUwOS1pbWFnZS1rd3lzZWZvMC5qcGc.jpg',
    'Makeup and beauty details', 'Rawpixel', 'CC0', CC0, 'https://www.rawpixel.com/',
  ),
  music: external(
    'https://live.staticflickr.com/65535/51877280903_1a3107916c_b.jpg',
    'Concert crowd and stage lights', 'dejankrsmanovic', 'CC BY 2.0', CC_BY_2, flickrPage('51877280903'),
  ),
  gaming: external(
    'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvdXB3azYyMDU2Mzk2LXdpa2ltZWRpYS1pbWFnZS1rb3dvMmg1Zy5qcGc.jpg',
    'Gaming controller close-up', 'Rawpixel', 'CC0', CC0, 'https://www.rawpixel.com/',
  ),
  sports: external(
    'https://live.staticflickr.com/65535/50655537433_54d4a7d1e8_b.jpg',
    'Sports action', 'Ivan Radic', 'CC BY 2.0', CC_BY_2, flickrPage('50655537433'),
  ),
  flowers: external(
    'https://live.staticflickr.com/65535/52699789055_e74049b2b0_b.jpg',
    'Soft flowers', 'aparlette', 'CC BY 2.0', CC_BY_2, flickrPage('52699789055'),
  ),
  car: external(
    'https://live.staticflickr.com/65535/52123086439_ed6c46f700_b.jpg',
    'Car on the road', 'aldenjewell', 'CC BY 2.0', CC_BY_2, flickrPage('52123086439'),
  ),
  nightroad: external(
    'https://live.staticflickr.com/5671/21113526654_38ddb03c3c_b.jpg',
    'Night road lights', 'RG in TLV', 'CC BY 2.0', CC_BY_2, flickrPage('21113526654'),
  ),
  school: external(
    'https://live.staticflickr.com/1890/43679970155_3e48668eda_b.jpg',
    'Classroom desks', 'Semtrio', 'CC BY 2.0', CC_BY_2, flickrPage('43679970155'),
  ),
  product: external(
    'https://live.staticflickr.com/65535/49726160161_aa0f203edd_b.jpg',
    'Product photography setup', 'Mervtography', 'CC BY 2.0', CC_BY_2, flickrPage('49726160161'),
  ),
  package: external(
    'https://live.staticflickr.com/65535/48683808617_0c3b60f742_b.jpg',
    'Parcel ready to unbox', 'Fresh Materials', 'CC BY 2.0', CC_BY_2, flickrPage('48683808617'),
  ),
  hotel: external(
    'https://live.staticflickr.com/65535/54787542486_1b1cb468e7_b.jpg',
    'Hotel room', 'sarahstierch', 'CC0', CC0, flickrPage('54787542486'),
  ),
  barber: external(
    'https://live.staticflickr.com/65535/51825433344_797552ffbd_b.jpg',
    'Barber at work', 'judithjackson957', 'CC BY 2.0', CC_BY_2, flickrPage('51825433344'),
  ),
  greenscreen: external(
    'https://live.staticflickr.com/65535/51660131363_2dc408940b_b.jpg',
    'Green screen studio', 'kinseikun', 'CC BY 2.0', CC_BY_2, flickrPage('51660131363'),
  ),
  realestate: external(
    'https://live.staticflickr.com/65535/51316127448_544fdbe1d5_b.jpg',
    'House exterior', 'Onasill / Bill Badzo', 'CC BY-SA 2.0', CC_BY_SA_2, flickrPage('51316127448'),
  ),

  catVideo: clip(
    'd/da/Cat_playing_with_a_round_track_toy.webm/Cat_playing_with_a_round_track_toy.webm.240p.vp9.webm',
    'd/da', 'Cat_playing_with_a_round_track_toy.webm',
    'Cat playing with a round track toy', 'Clement Bucco-Lechat', 'CC BY-SA 3.0', CC_BY_SA_3,
  ),
  oceanVideo: clip(
    '9/9b/Ocean_surface_waves_02.ogv/Ocean_surface_waves_02.ogv.240p.vp9.webm',
    '9/9b', 'Ocean_surface_waves_02.ogv',
    'Ocean surface waves', 'Mostafameraji', 'CC0', CC0,
  ),
  cityVideo: clip(
    'e/e1/Nairobi-_A_Timelapse_Portrait.webm/Nairobi-_A_Timelapse_Portrait.webm.240p.vp9.webm',
    'e/e1', 'Nairobi-_A_Timelapse_Portrait.webm',
    'Nairobi timelapse', 'xixo collective', 'CC BY 3.0', CC_BY_3,
  ),
  natureVideo: clip(
    'f/fa/Waterfall_on_Falls_Creek%2C_south_of_Augusta%2C_Montana_%2852974925584%29.webm/Waterfall_on_Falls_Creek%2C_south_of_Augusta%2C_Montana_%2852974925584%29.webm.240p.vp9.webm',
    'f/fa', 'Waterfall_on_Falls_Creek%2C_south_of_Augusta%2C_Montana_%2852974925584%29.webm',
    'Waterfall on Falls Creek', 'Forest Service Northern Region', 'Public domain', PUBLIC_DOMAIN,
  ),
  cookingVideo: clip(
    'f/f2/Preparation_of_a_traditional_Ugandan_dish_using_peeled_beans_and_cowpeas_leaves.webm/Preparation_of_a_traditional_Ugandan_dish_using_peeled_beans_and_cowpeas_leaves.webm.480p.vp9.webm',
    'f/f2', 'Preparation_of_a_traditional_Ugandan_dish_using_peeled_beans_and_cowpeas_leaves.webm',
    'Preparing a traditional Ugandan dish', 'Oliversamson1', 'CC0', CC0,
  ),
  danceVideo: clip(
    '4/46/Baganda_traditional_dance_01.webm/Baganda_traditional_dance_01.webm.240p.vp9.webm',
    '4/46', 'Baganda_traditional_dance_01.webm',
    'Baganda traditional dance', 'Kateregga1', 'CC BY-SA 4.0', CC_BY_SA_4,
  ),
  concertVideo: clip(
    '5/5a/Yokota_Music_Festival_2025_No_Graphics_%28995231%29.webm/Yokota_Music_Festival_2025_No_Graphics_%28995231%29.webm.240p.vp9.webm',
    '5/5a', 'Yokota_Music_Festival_2025_No_Graphics_%28995231%29.webm',
    'Yokota Music Festival', 'U.S. Navy', 'Public domain', PUBLIC_DOMAIN,
  ),
  sportsVideo: clip(
    '1/11/Match_de_football_France-Allemagne_-_16_octobre_2018_-_Corner_fran%C3%A7ais_%281%29.ogv/Match_de_football_France-Allemagne_-_16_octobre_2018_-_Corner_fran%C3%A7ais_%281%29.ogv.240p.vp9.webm',
    '1/11', 'Match_de_football_France-Allemagne_-_16_octobre_2018_-_Corner_fran%C3%A7ais_%281%29.ogv',
    'France–Germany football corner', 'Like tears in rain', 'CC BY-SA 4.0', CC_BY_SA_4,
  ),
  nightdriveVideo: clip(
    '2/24/A_quick_drive_through_Cabo_San_Lucas_at_night._Timelapse.webm/A_quick_drive_through_Cabo_San_Lucas_at_night._Timelapse.webm.240p.vp9.webm',
    '2/24', 'A_quick_drive_through_Cabo_San_Lucas_at_night._Timelapse.webm',
    'Night drive through Cabo San Lucas', 'Kissmykumbaya', 'CC0', CC0,
  ),
  coffeeVideo: clip(
    '3/3c/Moccamaster_coffee_maker.webm/Moccamaster_coffee_maker.webm.240p.vp9.webm',
    '3/3c', 'Moccamaster_coffee_maker.webm',
    'Moccamaster coffee maker', 'Erik Palsson', 'CC BY 3.0', CC_BY_3,
  ),
  rainVideo: clip(
    '9/95/Raindrops_against_the_window_in_the_night_city%2C_Las_Palmas.webm/Raindrops_against_the_window_in_the_night_city%2C_Las_Palmas.webm.240p.vp9.webm',
    '9/95', 'Raindrops_against_the_window_in_the_night_city%2C_Las_Palmas.webm',
    'Raindrops against a night window', 'slavikfi', 'CC0', CC0,
  ),
  sunsetVideo: clip(
    'e/e9/Sunset_Near_Hidden_Valley_timelapse_%2840734114682%29.webm/Sunset_Near_Hidden_Valley_timelapse_%2840734114682%29.webm.240p.vp9.webm',
    'e/e9', 'Sunset_Near_Hidden_Valley_timelapse_%2840734114682%29.webm',
    'Sunset near Hidden Valley', 'Joshua Tree National Park', 'Public domain', PUBLIC_DOMAIN,
  ),
  marketVideo: clip(
    '0/04/Market_Street%2C_Fremantle.ogv/Market_Street%2C_Fremantle.ogv.240p.vp9.webm',
    '0/04', 'Market_Street%2C_Fremantle.ogv',
    'Market Street, Fremantle', 'Evad37', 'CC0', CC0,
  ),
  trainVideo: clip(
    '4/47/Tokyo_-_Kawagoe_train_passing_by_platform.webm/Tokyo_-_Kawagoe_train_passing_by_platform.webm.240p.vp9.webm',
    '4/47', 'Tokyo_-_Kawagoe_train_passing_by_platform.webm',
    'Train passing a platform in Tokyo', 'franck injapan', 'CC0', CC0,
  ),
  citywalkVideo: clip(
    'a/aa/Walking_in_SOFIA_-_Bulgaria_-_4K_60fps_%28UHD%29.webm/Walking_in_SOFIA_-_Bulgaria_-_4K_60fps_%28UHD%29.webm.240p.vp9.webm',
    'a/aa', 'Walking_in_SOFIA_-_Bulgaria_-_4K_60fps_%28UHD%29.webm',
    'Walking in Sofia, Bulgaria', 'POPtravel', 'CC BY 3.0', CC_BY_3,
  ),
  travelVideo: clip(
    '5/5e/Pacific_Passport-_Carp_Beach%2C_Iwakuni%2C_Japan_2026_%281017259%29.webm/Pacific_Passport-_Carp_Beach%2C_Iwakuni%2C_Japan_2026_%281017259%29.webm.240p.vp9.webm',
    '5/5e', 'Pacific_Passport-_Carp_Beach%2C_Iwakuni%2C_Japan_2026_%281017259%29.webm',
    'Carp Beach, Iwakuni, Japan', 'U.S. Marine Corps', 'Public domain', PUBLIC_DOMAIN,
  ),
}

/**
 * Templates that are obviously about motion get a real clip instead of a
 * still. Keys are the actual template ids from templates.ts and the three
 * platform libraries.
 */
const VIDEO_TEMPLATE_IDS: Record<string, string> = {
  'reels-travel': 'coffeeVideo',
  'yt-vlog': 'citywalkVideo',
  'yt-cinematic': 'natureVideo',
  'event-1': 'concertVideo',
  'sports-live': 'sportsVideo',
  'tt-transition-challenge': 'danceVideo',
  'tt-duet': 'concertVideo',
  'tt-recipe': 'cookingVideo',
  'tt-citywalk': 'citywalkVideo',
  'tt-nightdrive': 'nightdriveVideo',
  'tt-pettok': 'catVideo',
  'tt-travelreel': 'travelVideo',
  'tt-5amclub': 'coffeeVideo',
  'capcut-beatsync': 'concertVideo',
  'capcut-smoothzoom': 'cityVideo',
  'capcut-speedramp': 'nightdriveVideo',
  'capcut-mirror': 'oceanVideo',
  'capcut-spin': 'danceVideo',
  'capcut-softfade': 'sunsetVideo',
  'capcut-vlogopener': 'coffeeVideo',
  'capcut-trailer': 'natureVideo',
  'capcut-documentary': 'cityVideo',
  'capcut-glitch': 'cityVideo',
  'capcut-food': 'cookingVideo',
  'capcut-travel': 'travelVideo',
  'capcut-dance': 'danceVideo',
  'capcut-sports': 'sportsVideo',
  'capcut-motivation': 'natureVideo',
}

/** Ordered keyword rules. Earlier rules win, so put specific words first. */
const NAME_RULES: Array<[RegExp, string]> = [
  [/meal ?prep/, 'mealprep'],
  [/skin ?care|grwm|get ready/, 'skincare'],
  [/glow|makeup|beauty/, 'makeup'],
  [/recipe|cook|food|foodie/, 'food'],
  [/coffee|morning|cafe|5 ?am/, 'coffee'],
  [/city ?walk|walking/, 'citywalk'],
  [/night ?drive|night road/, 'nightroad'],
  [/travel|destination|trip|vacation|beach/, 'travel'],
  [/puppy|\bpet\b|\bdogs?\b|\bcats?\b/, 'dog'],
  [/unbox|package|diy/, 'package'],
  [/gaming|game|esports/, 'gaming'],
  [/product|\breview\b/, 'product'],
  [/outfit|streetwear|wool|fit check|fashion/, 'fashion'],
  [/aesthetic|style transfer|art|anime|abstract|double exposure/, 'art'],
  [/lyric|karaoke|music|beat|singer/, 'music'],
  [/\babs\b|workout|gym|fitness/, 'fitness'],
  [/sport|football/, 'sports'],
  [/study|exam|school|class|education|tutorial flow/, 'study'],
  [/\bebook\b|\bbooks?\b|documentary|\bquote|certificate|award/, 'books'],
  [/resume|\bdesk\b|setup/, 'desk'],
  [/tutorial|how to|life hack|quick|webinar|workshop/, 'workspace'],
  [/green ?screen/, 'greenscreen'],
  [/\bsale\b|shopping|\bshop\b|discount/, 'shopping'],
  [/fundrais|charity|thank/, 'flowers'],
  [/youtube|thumbnail/, 'gaming'],
  [/pitch|linkedin|agency|business|ceo|brand|growth|report|infographic|\bapp\b|launch|job offer/, 'business'],
  [/wedding|couple|invitation/, 'wedding'],
  [/birthday|party/, 'birthday'],
  [/concert|event|festival|flyer/, 'concert'],
  [/before.?after/, 'portrait'],
  [/dance|transition|mirror|spin/, 'dance'],
  [/real estate|property|listing/, 'realestate'],
  [/restaurant|menu/, 'restaurant'],
  [/cinematic|trailer|nature|waterfall/, 'nature'],
  [/sunset|golden hour|soft fade/, 'sunset'],
  [/ocean|wave|mirror/, 'ocean'],
  [/city|urban|glitch|street/, 'city'],
  [/vlog/, 'citywalk'],
  [/daily|reminder|\bsky\b|cloud|outro|channel/, 'sky'],
  [/motivation|mindset|deep work|defense/, 'mountains'],
  [/minimal|clean|white/, 'minimal'],
  [/portrait|pov|story|comedy|funny|skit|caption|hook/, 'portrait'],
  [/\blogo\b/, 'cafe'],
  [/train|airport/, 'train'],
  [/market/, 'market'],
]

const CATEGORY_FALLBACK: Record<string, string> = {
  TikTok: 'dance',
  Reels: 'coffee',
  Shorts: 'study',
  Instagram: 'minimal',
  YouTube: 'citywalk',
  Facebook: 'business',
  'Facebook Ads': 'chart',
  Business: 'office',
  Marketing: 'art',
  Logo: 'cafe',
  Motivation: 'mountains',
  Education: 'books',
  Quotes: 'portrait',
  Birthday: 'birthday',
  Event: 'concert',
  Travel: 'travel',
  Fashion: 'fashion',
  Sports: 'sports',
  Canva: 'minimal',
  CapCut: 'dance',
}

/**
 * Returns the real photo/video that matches a template's id, name and
 * category. Always returns an entry, so no card falls back to a gradient.
 */
export function resolveTemplateMedia(id: string, name: string, category: string): TemplateMedia {
  const videoKey = VIDEO_TEMPLATE_IDS[id]
  if (videoKey && TEMPLATE_MEDIA_CATALOG[videoKey]) return TEMPLATE_MEDIA_CATALOG[videoKey]

  const haystack = `${id} ${name}`.toLowerCase()
  for (const [pattern, key] of NAME_RULES) {
    if (pattern.test(haystack) && TEMPLATE_MEDIA_CATALOG[key]) return TEMPLATE_MEDIA_CATALOG[key]
  }

  const fallbackKey = CATEGORY_FALLBACK[category] || 'minimal'
  return TEMPLATE_MEDIA_CATALOG[fallbackKey] || TEMPLATE_MEDIA_CATALOG.minimal
}
