// Photo and screenshot manifest for public/galleries/ and public/projects/. Maintained by hand; run
// `node scripts/verify-galleries.mjs` after local photo edits to check it against the files.
import type { GalleryCover, GalleryPhoto, GallerySlug, ImageVariant } from './types'

export const galleryPhotos: Record<GallerySlug, { cover: GalleryCover; photos: GalleryPhoto[] }> = {
  'appalachian-trail': {
    cover: {
      variants: [
        { src: '/galleries/appalachian-trail/10-796c869a-960.webp', width: 960, height: 640 },
        { src: '/galleries/appalachian-trail/10-796c869a-1920.webp', width: 1920, height: 1280 }
      ],
      blurDataURL:
        'data:image/webp;base64,UklGRn4AAABXRUJQVlA4IHIAAADwAQCdASoQAAsAAcAsJQBOgCHZsqQNJAAA/vq+39eUQCIh0FF6IQaF7zXypeAKqTRvriOeG0l9YheAforwRR7JQecGdl+x7tzB8EY/Tt+0idHxVDTRjTGtNLjlTDxJyCLxBBUr+j2RBAv4piBeu6BkgAA='
    },
    photos: [
      {
        id: '2zYHSzu7ckCJHlesR8Z4yF',
        caption: 'Katahdin Stream. Maine, July 7, 2016.',
        variants: [
          { src: '/galleries/appalachian-trail/01-53d8e71d-960.webp', width: 960, height: 640 },
          { src: '/galleries/appalachian-trail/01-53d8e71d-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRoAAAABXRUJQVlA4IHQAAAAQAgCdASoQAAsAAcAsJQBOgMXI5cEl/ZSAAP78Uq9C6lDv6j3+/Ft+DrmJzAIkqCFPU5ywUfC9nFL4lbufvV7+R9aSYujEK6zj37vH7UzpR+nz/CvqrYSJfRzTzcwyo0cufSpOFVjzAfcMTmeqD6cKYXgAAA=='
      },
      {
        id: '66QP8HnK2DuUq7zjcs5bgz',
        caption: 'Daicey Pond in Baxter State Park. Maine, July 8, 2016.',
        variants: [
          { src: '/galleries/appalachian-trail/02-ed0d6eb6-960.webp', width: 960, height: 640 },
          { src: '/galleries/appalachian-trail/02-ed0d6eb6-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRpgAAABXRUJQVlA4IIwAAABwAgCdASoQAAsAAcAsJbAC7AYsPjDWeEvAvdIAAP7KbeMzo7lX0wTZmFHYKAHKvLAdPmf+M+18KKVvlEsYsgJ1LULYqJG1N1mruoFo+3cu/r5/fO+/an+XCi7Ibh2eu+PTGk9ax8a/gVDd5/dq5LtCzwrP+qNuygGHiD+sEx2Ae2Ilv/M9bmPTP0AAAA=='
      },
      {
        id: '6OJu4hViaqtUyXMvKVohci',
        caption: 'The Rainbow Ledges in the 100 Mile Wilderness. Maine, July 9, 2016.',
        variants: [
          { src: '/galleries/appalachian-trail/03-e3cc88c5-960.webp', width: 960, height: 640 },
          { src: '/galleries/appalachian-trail/03-e3cc88c5-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRoQAAABXRUJQVlA4IHgAAAAQAgCdASoQAAsAAcAsJYwCdAYtBLtCJwwAAP7uKsNS8bOgacG6mPE46ztpLSk5/tmJnf8bXn5/stiSSFI/h8n5k4Gbwy2e11fqNdf1fS57wVNWVaG859j3JFbsxZvAoB+88G5QNzPHNJcQzT8QmwNPzInD3CjYAAA='
      },
      {
        id: '2I4KsDRPhUgXGQ6ZgWT0Aw',
        caption: 'Mount Katahdin can be seen from the shores of Pemadumcook Lake. Maine, July 13, 2016.',
        variants: [
          { src: '/galleries/appalachian-trail/04-9f9b753b-960.webp', width: 960, height: 640 },
          { src: '/galleries/appalachian-trail/04-9f9b753b-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAAAwAgCdASoQAAsAAcAsJagCdAEXf+xUWw4dQAD+/fNoEzLg5PONA3dTvZbpwVGsMv6QEbO3FJ778krXweC9SUmUaXisp1nkiq17pcfOEweEjeu5eHAn2KAE0P5nquFfoakBI5q7fsf068/LYLf27s/ydJr3P57e5aHAAA=='
      },
      {
        id: '19YkPf95273kbJrfPvWGIO',
        caption: 'Atop the summit of White Cap Mountain. Maine, July 16, 2016.',
        variants: [
          { src: '/galleries/appalachian-trail/05-32bcf353-960.webp', width: 960, height: 640 },
          { src: '/galleries/appalachian-trail/05-32bcf353-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAABwAgCdASoQAAsAAcAsJQBOgMWW5URZM/dQbVuAAP7hq//weceyDv5hpro9uXa8HWFcF8ED/lfn6l4cTkcYbCW3ZVocTUoDeVvkkPtvEXBmCVQjX8+pw9lR/qYblmX5ePZgzA+97F65f6NB975yi7RKy03NZulcpDYRqn5pwkhchjdo4huT7KTjWAA='
      },
      {
        id: '31CFWrXpEzdBEOyczonMy5',
        caption: 'From the summit of Chairback Mountain. Maine, July 19, 2016.',
        variants: [
          { src: '/galleries/appalachian-trail/06-23a2f829-960.webp', width: 960, height: 640 },
          { src: '/galleries/appalachian-trail/06-23a2f829-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRoQAAABXRUJQVlA4IHgAAAAQAgCdASoQAAsAAcAsJbACdAEQC5UIFEAAAOJo7tXnJgEBB4jRxVZbF/L6vlG/FeL8y3/EH++xbiS/1DE5klZepaZXTUf1f43OVuKXmQbCZx79xBnVOefRnm0o6f+t/Vh292u1tX7Rz33frENvl0DbW7NH9pttIAA='
      },
      {
        id: '4XGEjvKtgxpFApWfxXKiR0',
        caption: 'The moonlit waters of Cloud Pond. Maine, July 20, 2016.',
        variants: [
          { src: '/galleries/appalachian-trail/07-7b5a8924-960.webp', width: 960, height: 640 },
          { src: '/galleries/appalachian-trail/07-7b5a8924-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAAAwAgCdASoQAAsAAcAsJZACdAEWUM1bqrk0AAD+Sil57aa0Yvcnh0c9WBgM0CikJTsB1pyjGzVDu3Lcfj6aJ4Ye/5P+IUN6o8KC4OI4XFEAAA=='
      },
      {
        id: 'rGBxIlsArVQRLrE6Xy6or',
        caption: 'Moxie Bald Mountain. Maine, July 25, 2016.',
        variants: [
          { src: '/galleries/appalachian-trail/08-abbb82f8-960.webp', width: 960, height: 640 },
          { src: '/galleries/appalachian-trail/08-abbb82f8-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAABQAgCdASoQAAsAAcAsJZACdB2gDZMrcKo36QAA/vG+tx+XH0/edv4PHrTYs6Bx52LCMhFRjQQaCcruVtBu4RuBS2yxo6Aq5hb8+E57wax1iqVFsvO3tnkHrttgLuOIZg13tm1Uib1jKdRtW/nrkPxEIV4oyZ2QDOtXHqvOAAA='
      },
      {
        id: '2yO7fPGHkfujwc4553h45c',
        caption: 'Wild blueberries grow throughout Moxie Bald Mountain in summer. Maine, July 25, 2016.',
        variants: [
          { src: '/galleries/appalachian-trail/09-603ff46f-960.webp', width: 960, height: 640 },
          { src: '/galleries/appalachian-trail/09-603ff46f-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRoAAAABXRUJQVlA4IHQAAABQAgCdASoQAAsAAcAsJZACdAYsjypIOubKHgAA/viAh4YWHJQMDWKhCpn3fj8ChYar4adH0vfWXakWsRfikx6c31iUuvBMRvOm1PRGNlF0YiiCpCfVGuTsVyI/oKXu7SY54WG9/Z36+VW5iO+Fy+e/nNAAAA=='
      },
      {
        id: '1M2WLMrxewhq63N57yb6gj',
        caption: 'Moxie Bald Mountain. Maine, July 25, 2016.',
        variants: [
          { src: '/galleries/appalachian-trail/10-796c869a-960.webp', width: 960, height: 640 },
          { src: '/galleries/appalachian-trail/10-796c869a-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRn4AAABXRUJQVlA4IHIAAADwAQCdASoQAAsAAcAsJQBOgCHZsqQNJAAA/vq+39eUQCIh0FF6IQaF7zXypeAKqTRvriOeG0l9YheAforwRR7JQecGdl+x7tzB8EY/Tt+0idHxVDTRjTGtNLjlTDxJyCLxBBUr+j2RBAv4piBeu6BkgAA='
      },
      {
        id: '50iVI7og5Z5gi1Q4PoH4dN',
        caption: 'From the Avery Peak of the Bigelow Range. Maine, July 31, 2016.',
        variants: [
          { src: '/galleries/appalachian-trail/11-6f6e4ac6-960.webp', width: 960, height: 640 },
          { src: '/galleries/appalachian-trail/11-6f6e4ac6-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRpAAAABXRUJQVlA4IIQAAAAQAgCdASoQAAsAAcAsJaACdAED71AHYbaAAP4LJlb631Zqg+5CY+Eb8b8Dm+zbDR/jf1cVsOePiMg5PyH9ydDvmtH1P+cXqIGk6TtElTAH7ga2R/5A309mkj6V27eiRMzl+eptFVliAy0/iK8P0SD72Qy0oLeRrk9J/3NpO/L9nCCQAAA='
      },
      {
        id: '65ODVtBcfkSykoRtFV2Kn8',
        caption: 'A brief detour off the trail to the Height of Land scenic lookout. Maine, August 7, 2016.',
        variants: [
          { src: '/galleries/appalachian-trail/12-327fde45-960.webp', width: 960, height: 640 },
          { src: '/galleries/appalachian-trail/12-327fde45-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRnwAAABXRUJQVlA4IHAAAAAQAgCdASoQAAsAAcAsJZgCdAEPEH7PA/IAAP77NK8Ot2jWrkGOppz922ZNOERBMMGh1ITH/nu+bLs9Dz5fsL4qATyViSQwpWjAzqRAZCyQprb2k/e+44WG+nndyGSIvN1YTQjtfXKS14C+vUIJQfAA'
      },
      {
        id: '4Nut3YWXXNcVdrlfdSOsSp',
        caption: 'On the path to Mount Madison. New Hampshire, August 17, 2016.',
        variants: [
          { src: '/galleries/appalachian-trail/13-bdc26745-960.webp', width: 960, height: 640 },
          { src: '/galleries/appalachian-trail/13-bdc26745-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRoQAAABXRUJQVlA4IHgAAABQAgCdASoQAAsAAcAsJQBOgMXD3914J6OZsQAA/v0gutQbTnBoC+E+MdNBWxUKferqI46JF9xMvAA2jDD/iwfdJX/3xWoEWmMQ7J5tmy0Zvc/lXxXydz/3SDKOvAiPMNHIeofute8yXsSVEYk8cJsTz0rhW7gAAAA='
      },
      {
        id: '3iz6Q0vIHEsmmDeCNLZpVy',
        caption: 'Crossing the Presidential Range of the White Mountains. New Hampshire, August 18, 2016.',
        variants: [
          { src: '/galleries/appalachian-trail/14-d49f505f-960.webp', width: 960, height: 640 },
          { src: '/galleries/appalachian-trail/14-d49f505f-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRoQAAABXRUJQVlA4IHgAAACQAgCdASoQAAsAAcAsJQBOiP/xaqHImbweLLA5QAD+6FH/TAeMVzsG5op0Q+KF/hTNhduAf211eqBbQOsa7rW1BQULfgMIA0CN7SO1rTL8/sCFWKifY9ur9TlVJfUK2MYZrWepIK3m8viQUC8Th63WjI46Y0qgAAA='
      },
      {
        id: 'gtE4urgj74dqjKM6k7jVR',
        caption:
          'The summit of Mount Washington⁠⁠—home to the most dangerous weather in the United States. New Hampshire, August 18, 2016.',
        variants: [
          { src: '/galleries/appalachian-trail/15-e6345faf-960.webp', width: 960, height: 640 },
          { src: '/galleries/appalachian-trail/15-e6345faf-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRoAAAABXRUJQVlA4IHQAAADwAQCdASoQAAsAAcAsJZwCdADdgEkG/QAA/vwXQU227ZqGlxIQv+2vbDEyJ2e9FIhDXCWHNnDfHQbjevSR7rb3I9a6J9gnb3M3S5UvkGzq3/gofiVOu5mYmYscDHjCErOMVNNvXwecweg0qeY3rTHuByAAAA=='
      },
      {
        id: '1MWsvDHoMKUIPPMsw8CxTR',
        caption: 'The White Mountains. New Hampshire, August 18, 2016.',
        variants: [
          { src: '/galleries/appalachian-trail/16-01e48c0f-960.webp', width: 960, height: 640 },
          { src: '/galleries/appalachian-trail/16-01e48c0f-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRoQAAABXRUJQVlA4IHgAAAAwAgCdASoQAAsAAcAsJZACsAYsjvazZZPVsAD++NJ/N5Rlg76QGMmsMnuKFyvIyt9Hbh8OPp9xMtMCLNDNYjoY5DxTUDJcTnYWRH3YqKHM2UrbTtDZWVmqN+MlBYif7to6Qeut7sDK2E8XzoDRTpkJruG9QyTkgAA='
      },
      {
        id: '1aQsIapYWI5cflDlUp2Cmp',
        caption: 'A red-spotted newt in the White Rocks National Recreation Area. Vermont, September 6, 2016.',
        variants: [
          { src: '/galleries/appalachian-trail/17-afbcec8f-960.webp', width: 960, height: 640 },
          { src: '/galleries/appalachian-trail/17-afbcec8f-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRoQAAABXRUJQVlA4IHgAAABQAgCdASoQAAsAAcAsJQBOgMWR1XxLmpm5VgAA9ZsU3WMOThAULLPD/G0EMHQjjGI4vi5YyVR3bjXAmlZl1dfqayfwomWlwFVHe6vtxJdwvZTj1KuXuf+PQ9xoP1zkPVgPTxuTQoB6GLmVHjSdJWK29d/YH+Qx0AA='
      },
      {
        id: '4OoUOafS7UZgFjm1Da6DRR',
        caption:
          'A rock garden atop White Rock Junction in the Green Mountain National Forest. Vermont, September 7, 2016.',
        variants: [
          { src: '/galleries/appalachian-trail/18-88e06cf1-960.webp', width: 960, height: 640 },
          { src: '/galleries/appalachian-trail/18-88e06cf1-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAABQAgCdASoQAAsAAcAsJZQC7AYt92ls5cG45EAA/tDW7WiJhZxcqrGHF16eGS91yEKdzIJtGeSp51yPadgWml0Pdabe+WKvvwve1zfikuKvgumZScXub8TjpwxxAgUSS66UZs14fAAAAA=='
      },
      {
        id: '3hNqcPZ8Vxre9BwyNOpiFN',
        caption: 'Relaxing with a timber rattlesnake on Mount Easter. Connecticut, September 26, 2016.',
        variants: [
          { src: '/galleries/appalachian-trail/19-ab59f4fd-960.webp', width: 960, height: 640 },
          { src: '/galleries/appalachian-trail/19-ab59f4fd-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAABwAgCdASoQAAsAAcAsJZACdAYulznGhk5eme0AAP3VzOfe+lCx42+IZ0S7mUQNbstqHMk5qAKdMnSOfReYKdOTE9WgnKf7cx4LAv7cM/dNfy3SMrXxAQN/eJbdZCjYKoErItqrhIcYkwuIF7ygAA=='
      },
      {
        id: '4VCbOQWCzbLFMicRq4QRXI',
        caption: 'Enjoying the company of a poisonous hickory tussock moth caterpillar. New York, September 29, 2016.',
        variants: [
          { src: '/galleries/appalachian-trail/20-edaed331-960.webp', width: 960, height: 640 },
          { src: '/galleries/appalachian-trail/20-edaed331-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRpgAAABXRUJQVlA4IIwAAABwAgCdASoQAAsAAcAsJbACdAYvhzFGvG4fTggAAP7334wcZkQuOBQp6YOPgZCOR/Ed97UukIipUZOXGQQ7gXFx9RiaVkRW0J8Wg3F2cQoVm1nyFll/SHXoA8uVued+2sX3+ZVPUjO5xvS60WY+Iimd/0ygiacEO4/zdtes+enLtooc1WiC7LV86sAAAA=='
      },
      {
        id: 'TLs9slFIZkdxUxYI4cyEc',
        caption: 'New York, October 6, 2016.',
        variants: [
          { src: '/galleries/appalachian-trail/21-5bafa997-960.webp', width: 960, height: 640 },
          { src: '/galleries/appalachian-trail/21-5bafa997-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAADwAgCdASoQAAsAAcAsJbACdEyAfqAK+lzk2Ikb2XOygAD+6V+fZyy194+9mh/1HNTcZs9OxpEzYOfIwg34Jy1dLhu+uK9lKV6ftTxZ+3BTJE8ns91H6kohknustt1m5YBBTI3j/kjg+ghI2/5mWpEN5jf8NYqaF6j4whumZZYT/JR/1fUgAA=='
      },
      {
        id: '6S2QMJcGiv0QYozl94hTuf',
        caption: 'Harriman State Park. New York, October 12, 2016.',
        variants: [
          { src: '/galleries/appalachian-trail/22-ab430666-960.webp', width: 960, height: 640 },
          { src: '/galleries/appalachian-trail/22-ab430666-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAADwAQCdASoQAAsAAcAsJYgCdAEPEB/1Y2AA/rI/+TWxcw8bPavkpzqrhpaq3yJ6PWIsm4DSi2un+0rRGZIHynLpJHhyxWH63MzfZjxbm24dYTbjxL8H2gQbcblOSNelhw+YDAAA'
      },
      {
        id: '5Avmle7qNXnCXnHJXbLF3D',
        caption: 'Harriman State Park. New York, October 12, 2016.',
        variants: [
          { src: '/galleries/appalachian-trail/23-b4740b35-960.webp', width: 960, height: 640 },
          { src: '/galleries/appalachian-trail/23-b4740b35-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAADwAgCdASoQAAsAAcAsJbACdLoAkwDpSyILIPp3pzWzAAD+9b6+aXzLnrvneS3r+oW8sw7Pfj/RbUnX7PTkENaH/KxTGJr3ztxufyscm9H9nV7fuQjZJ/kgXZ1xbmuQqJbTHNMbzmjW3NavwmYeh8fdiQj4R4SOXTg4R7tb0JmJ/6Q1mV9YWCp+AAA='
      },
      {
        id: 'c0T0icZJ1FteVpyBKzrXu',
        caption: 'Harriman State Park. New York, October 12, 2016.',
        variants: [
          { src: '/galleries/appalachian-trail/24-31fe5ca7-960.webp', width: 960, height: 640 },
          { src: '/galleries/appalachian-trail/24-31fe5ca7-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAAAwAgCdASoQAAsAAcAsJbACdAYv1vsn8xLl8AD+Zt/U+ETYmzkH0OYDoJhz8jL2a5xI7Y84dQQRI0tWvV0chf3zznOEgD2b9d96UY/N1dsojbvPeOtK1kXHKmrujYm7Af5I4yN2h/AFttUfM7p854RCBtM7rsAA'
      },
      {
        id: '2U9InWjpPWW3Ego3rcAAGj',
        caption: "Together with Jake and Jake at Jim Murray's farm. New York, October 18, 2016.",
        variants: [
          { src: '/galleries/appalachian-trail/25-2b5e02fe-960.webp', width: 960, height: 640 },
          { src: '/galleries/appalachian-trail/25-2b5e02fe-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRpwAAABXRUJQVlA4IJAAAACwAgCdASoQAAsAAcAsJbACdDBGCIgMRAJWjNJv8AAA/ofzdHbdiRyzZwm/mUseR9LMf8U3b1EF+1zwf4dTM/XmKuxpB/KrunzVqlxXZvzPOkOifMfe3DBsPtRRRMCN3k+MN8lwvH4ICRASqkX9WH8TqoIfyUvw9vpxNv9vN7MFO33Kt6yhHr/8+CBoVcSAAAA='
      },
      {
        id: '2QXPEmqn0zJCmhKHAo5nan',
        caption: 'Kittatinny Mountain. Pennsylvania, October 23, 2016.',
        variants: [
          { src: '/galleries/appalachian-trail/26-9ab18aa7-960.webp', width: 960, height: 640 },
          { src: '/galleries/appalachian-trail/26-9ab18aa7-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRowAAABXRUJQVlA4IIAAAACwAgCdASoQAAsAAcAsJYgCdGuAiwAck6EfvonkRfgA/pmKym2YnE5ZfQsvmeWbPLx/u9MO4Wgt9rHQ9ixd4MGeUhjYKtWR3VveZ44DGgLmJjPb1W6dcX+apoN7foORaTpzLTfg8halkgOceqHTe5K90ZPNq6dXWseSte9PWAAAAA=='
      },
      {
        id: '1ucxlIZHpwFFGgUA53mROr',
        caption: 'Sunset in the Pennsylvania State Game Lands. Pennsylvania, October 29, 2016.',
        variants: [
          { src: '/galleries/appalachian-trail/27-569af970-960.webp', width: 960, height: 640 },
          { src: '/galleries/appalachian-trail/27-569af970-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAAAQAgCdASoQAAsAAcAsJYgCdB2gAaQF5wYAAP77k2fzMYLXvQvOpBSqvYA/VtP8DX9anRMNh2pW6Nhl6Riyj5DX4h5szAC5avKnTFyA1wz/yX22lxrvPjCUwHiw/7jO7bQAAA=='
      },
      {
        id: '3IdIy7QwkvhOOIe1r9P3cf',
        caption: 'Pennsylvania, November 3, 2016.',
        variants: [
          { src: '/galleries/appalachian-trail/28-ea068ccc-960.webp', width: 960, height: 640 },
          { src: '/galleries/appalachian-trail/28-ea068ccc-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRnIAAABXRUJQVlA4IGYAAADQAQCdASoQAAsAAcAsJQBOgBwr58MFgAD9uyARy7hEKAczTbBovX4X2WTl9IVyKvRZyJ9SQTQHzwHNYCfcbmq449iYLkXukSzxeMu+3ab1rywYtzBjJWek9zm8MPVeHeDPvVB/AAA='
      },
      {
        id: '2ei4F6MpByxA1ARRnEdbdy',
        caption: 'Farmlands sprawl across the town of Boiling Springs. Pennsylvania, November 4, 2016.',
        variants: [
          { src: '/galleries/appalachian-trail/29-1f8d342b-960.webp', width: 960, height: 640 },
          { src: '/galleries/appalachian-trail/29-1f8d342b-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAACQAgCdASoQAAsAAcAsJbACdGsAXH+B6E88aHX6AAD+8E1SQ15Fk+e99jDkFXpGtQAXUS892YmtLp0MO9lodYXB7QkeHgKMGgDLgzdk0bg9eEwTvByQArmdaUfYiTQFG3ebNY+jVfXQAA=='
      },
      {
        id: '5G1bfR3lYlaaGkRgQZ2HEf',
        caption:
          "The end of the ride at the Appalachian Trail Conservancy Headquarters in Harper's Ferry. West Virginia, November 11, 2016.",
        variants: [
          { src: '/galleries/appalachian-trail/30-4dfe82c8-960.webp', width: 960, height: 640 },
          { src: '/galleries/appalachian-trail/30-4dfe82c8-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAABwAgCdASoQAAsAAcAsJZQCdMn8IGknMC+9tdbQAP7sVThgU9HYnhe8X3x69nuZeMKv5w4Qf7djvcBbQxek/mGR4Lygco6km412Q6qLE+NalPlAkUmwxeN3TAWTnPmd9pv0ciD6zW7IQJdMu5qYdDA7MlPMgRjlMts9HZzhV2TYmIx8iw0ER70WLgA='
      }
    ]
  },
  chernobyl: {
    cover: {
      variants: [
        { src: '/galleries/chernobyl/07-e95587e0-960.webp', width: 960, height: 640 },
        { src: '/galleries/chernobyl/07-e95587e0-1920.webp', width: 1920, height: 1280 }
      ],
      blurDataURL:
        'data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAAAwAgCdASoQAAsAAcAsJQBOgMVp4T/1tG0SAAD++ZRN5BeGy7EJ+AS7KD1ClM0uZf6BqXwf6+dgjDBpOZfH2/Sh2Rw2ueKqdnPxK0CH4dVk06EV0qAxrRQq9hzc55zPIAu1l8M8ShFIISAA'
    },
    photos: [
      {
        id: 'yegv6Ga5wBaKKQVjCHI7y',
        caption: 'A shrine near the entrance of the Chernobyl Exclusion Zone.',
        variants: [
          { src: '/galleries/chernobyl/01-4c59737a-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/01-4c59737a-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAABQAgCdASoQAAsAAcAsJYgCdB2gDYlqUsbZ6YAA/vjz1jge9kRUHtf+1BcyremqCHtVtr/JnrHsMpvbS58xztQQPtyHQ963kC7IIe/bUbPaJoD0dp20fP78l6I+DedUfbtP3A5tu2Vy3VWXjNa9yrhBMKYt+ndR0obG4r5kjJaiJQWQ5gAAAA=='
      },
      {
        id: 'sCwmHUsQtHAbQqgU6werb',
        caption: 'Wild horses can be faintly seen in the distance.',
        variants: [
          { src: '/galleries/chernobyl/02-bdee132a-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/02-bdee132a-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRoQAAABXRUJQVlA4IHgAAAAwAgCdASoQAAsAAcAsJbACdAYvhKIbDNWwAAD++0CvWhDalofXr79cy9mMQPDEFU+/mJJyfwH6AY/52EWdtwmvpqN1a9T2xuWhJeM/KnUw3tjA3u2BnTkFQqmt3B3vP1jFMrzy6dxm3ml2GWRXF/OZPGJckMqqAAA='
      },
      {
        id: '3Ogv10HuyO48SSo8P8bREr',
        caption: 'The Chernobyl Nuclear Power Plant.',
        variants: [
          { src: '/galleries/chernobyl/03-863387be-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/03-863387be-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAADQAQCdASoQAAsAAcAsJQBOgCPtkKqGIAD+6vPo9LWBgaHgY81fg1c/brRRPAH+we2oW/luJ+U0DCIwO/QT2nj+/RlU+VfH9gcAiymtXyCP+e1yAAA='
      },
      {
        id: '3kRiflYERcdvXAXr1KL9Dk',
        caption:
          'The New Safe Confinement (left) was constructed to cover the aging sarcophagus which contains the exploded reactor.',
        variants: [
          { src: '/galleries/chernobyl/04-896b8134-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/04-896b8134-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAABQAgCdASoQAAsAAcAsJbACdH8AGCbytgFk4AAA/vZbRNIREjdhJYsL2gZ6TdlCf4YIN7jfzks0NbLs5F/3KmuDrR/rdJKu0kNYgSWryr622dKfG8OnWH93w2ieIIfEMrHsAA=='
      },
      {
        id: '7zEgVXcFizieWCFrTtTK9K',
        caption: '',
        alt: 'Dark sculpture in front of industrial buildings and a striped smokestack.',
        variants: [
          { src: '/galleries/chernobyl/05-4b967dd2-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/05-4b967dd2-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAABwAgCdASoQAAsAAcAsJYwCdH8AgoTL/5cMISyAAP77YebqtbXqh76zKpdOdBDkxcnfmUG9l9C3YGuD/7Jbm9VgihcVY6dwwIrjE3Li7c+dSjt8CoOkdXtq2syLlRTLhAqmHeqOfyMAAA=='
      },
      {
        id: '62REFLZyOI0OCNYO79M8IL',
        caption: 'One of two railways eventually used to slide the NSC over the exploded reactor.',
        variants: [
          { src: '/galleries/chernobyl/06-e654d208-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/06-e654d208-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRo4AAABXRUJQVlA4IIIAAABQAgCdASoQAAsAAcAsJZwCdAYqDwJQ5b4TuEAA/pw/1l7v7/6XKarJdPdiV1lTtKr48nfrLfEH//aNdxqfM26XINsLxjhqjU0ofzTBA1rj10ehDgR+qLYPSg8OCAwOPoodrk8+ENWx0oOI/N78OoAXKjE9NUVZKRZ5ykfZeDqyAAAA'
      },
      {
        id: '49uNiurchg5zwFBsSAtMCI',
        caption: 'The Chernobyl Memorial—located approximately 200 yards away from the exploded reactor.',
        variants: [
          { src: '/galleries/chernobyl/07-e95587e0-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/07-e95587e0-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAAAwAgCdASoQAAsAAcAsJQBOgMVp4T/1tG0SAAD++ZRN5BeGy7EJ+AS7KD1ClM0uZf6BqXwf6+dgjDBpOZfH2/Sh2Rw2ueKqdnPxK0CH4dVk06EV0qAxrRQq9hzc55zPIAu1l8M8ShFIISAA'
      },
      {
        id: '14kSAGtdWodj3PIrA3ckJe',
        caption: '',
        alt: 'Large metal arch under construction behind parked cars.',
        variants: [
          { src: '/galleries/chernobyl/08-7ad41583-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/08-7ad41583-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAAAwAgCdASoQAAsAAcAsJZQCdAD2Ol4vsff5AAD++teyqs8gcL+ofT3LRHHx9QsFug+eQRYqTBHmsuEdLdC1WAm/9imIvp62tt3v0JFaUAkbf/LJK0x8we/gKNYYesZ6C4otd4SXLdh48XuCpKk3aVH6hK33sR2Ecg2AAA=='
      },
      {
        id: 't2GRKYEzOPXPooZEOAM7j',
        caption:
          'Catfish thrive in a river next to the Chernobyl Nuclear Power Plant. Some have lived long enough to reach six feet in length.',
        variants: [
          { src: '/galleries/chernobyl/09-3f22d64c-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/09-3f22d64c-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAAAwAgCdASoQAAsAAcAsJZQAD4wMEixg0oxAIADJWE1NeivkSAfdX9M2BbMWiQYDxP9rPCPoRSjdbZFzhukI+qb7TAJonD3M9jBA8agjTRvWHt29J8AjrRlfP8HabaBAAAA='
      },
      {
        id: '6FpNNZnMGqcG1FiNXAabWW',
        caption: 'On the outskirts of the Kopachi kindergarten.',
        variants: [
          { src: '/galleries/chernobyl/10-17042a94-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/10-17042a94-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAAAwAgCdASoQAAsAAcAsJQBOgMX12+/0SunXWADODo+ofqLILtsJ7E9/UkMgTMp4N+iSsLwl8/gKzYGJjm0Ch9PZ8G3P27a1L+b+0hONUIIKB5QnvsvnLF+hre8kJbrq+fx4QypcVwwQAA=='
      },
      {
        id: '7J5O1taWPChXoWjCbPDKvQ',
        caption: '',
        alt: 'Brick building with blue window frames behind dense trees.',
        variants: [
          { src: '/galleries/chernobyl/11-edc36903-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/11-edc36903-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAAAwAgCdASoQAAsAAcAsJQBOgMWHxp4sV4HfMAD87FiasTja3X6Na/Og/NsL4KpyfyAH8B7Kq1RHCzBIIeU8sHb9hL9iS43ukDloGr520fpn4HB3jLCgh4Gr5o8dbbvo96HO08QnRA73ypJ16ohoAA=='
      },
      {
        id: '3R94UQwIIUEwHzuJBUzaRa',
        caption: '',
        alt: 'Narrow aisle between metal bunk beds with dusty bedding.',
        variants: [
          { src: '/galleries/chernobyl/12-ce4e0f96-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/12-ce4e0f96-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRoAAAABXRUJQVlA4IHQAAABQAgCdASoQAAsAAcAsJZQC7AYv/zgNCbhEAEAA/vijSOVXt1cnwTnHP6pNzZI61zkJ953qtxoZkKnoPNIcUb+XyM3lgroSvLPOtg50idwzqdtdfMHTevtWgX0fiaaZv396PSfOz2WPisZqn7z3PuDwxXJwAA=='
      },
      {
        id: '1SK0eQ3Yh3FJjkT6tP9ysv',
        caption: '',
        alt: 'Dusty metal bed frames beside tall windows with broken panes.',
        variants: [
          { src: '/galleries/chernobyl/13-413780cd-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/13-413780cd-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAACQAgCdASoQAAsAAcAsJZQCdBPAKjmo8zumem98AAD+9ukha1V3JdlfFx2xfti5t7r80nlJj885vRQDv56+W1d865OnVnTN+vJ/Bv9Sz3KDh2kxSgmCiYft5IUIccTJPWkH9j0zY3+Mv77WU3mxce0eaSuIzStgfuTgPhuGAAA='
      },
      {
        id: '7m5s54uGEXbEvdB6POrQxb',
        caption: '',
        alt: 'Plate on a dusty windowsill overlooking dense trees.',
        variants: [
          { src: '/galleries/chernobyl/14-e468f682-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/14-e468f682-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAACwAQCdASoQAAsAAcAsJZwAAqBmNk4wAP7+iQQY/5HVuP23DMGYbnGfq/n2l8v+lrCWil9CF4Q2h7M/NhCm8eoy+vJxyy9nppzeAB/PglfD9t5eAAA='
      },
      {
        id: '7lhe5FR1S11JPTAo9Uszeb',
        caption: 'The city of Pripyat once housed approximately 50,000 residents. It is now entirely abandoned.',
        variants: [
          { src: '/galleries/chernobyl/15-b39537e4-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/15-b39537e4-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAAAQAgCdASoQAAsAAcAsJYgCdAEPTCNmGYcQAP740nHZnB2RUSqKHW7dEfeA0Ho5IHHg1qVS2/umONnLU1zf6PqYKLErLmxP8lgImX+tt/nUOBI+awxzAbf3X4DGqo2MTEAAAA=='
      },
      {
        id: '5bTf9taYWoxhXmOQAhb2t8',
        caption: 'Inside a ruined gymnasium in Pripyat.',
        variants: [
          { src: '/galleries/chernobyl/16-49490ca5-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/16-49490ca5-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAACQAgCdASoQAAsAAcAsJQBdgMWW7ceaZgPO/9yH0ADOPy5oHvLaM0VigCowr/4Vek+3/H7dE7lexGlz7xWglW2a9VUtACaa2PMNw3iKrkAUyJbn0+p6Owz7icTpR5DXaiDEHvLWGb0nVjPwGEPg9uujMDdFAv2UOtP2sEcEwAA='
      },
      {
        id: 'qyX43Apc8OALwWjTvLM91',
        caption: '',
        alt: 'Diving platforms above an empty indoor pool marked with graffiti.',
        variants: [
          { src: '/galleries/chernobyl/17-506d284d-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/17-506d284d-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAADQAQCdASoQAAsAAcAsJQBOgB6MWdRWAAD+mClawkVZ3j2+2XZUd31s29JcjcCR9MjnJw0sCoGg2hGfR37X1LjHQCx4M+xozwQw82y9HoxFzB0HBM6GqESAQIYvk7+vcnFF3sLdBLKAbSEzAQAAAA=='
      },
      {
        id: '1Zbb7pngMBdAkEfEuwCLz4',
        caption: '',
        alt: 'Basketball backboard above a gym floor littered with broken boards.',
        variants: [
          { src: '/galleries/chernobyl/18-b5cbbc91-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/18-b5cbbc91-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAAAwAgCdASoQAAsAAcAsJYwC7AEUhvs98H55gAD8NBa1Qa2JKzLTir0FVCBLmAs/U95CwuQTQdaTyI0NcA9wwO4r78FyzM7pwmyZXbvwPtmsf3J2pEqp+CwU5VkBfMRFnxZ4fTtZViAAAA=='
      },
      {
        id: '3iN6vIAQU4taYzkvrUkxW0',
        caption: '',
        alt: 'Small green seedling among broken boards and shards of glass.',
        variants: [
          { src: '/galleries/chernobyl/19-dd67fb6e-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/19-dd67fb6e-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRpAAAABXRUJQVlA4IIQAAABQAgCdASoQAAsAAcAsJZQC7AYvf5EGyVxnsgAA/Z18nknbn3ll+lXKvld0coKOc8q7fR6T7I8ck1AhWn0WHWH6NTi8Ov2Lqc5jv5/5+ooVZjgthNC2GyG160F2ue+pPyO/aaFOH+ilNnDjQC/5RL8W7IEh5rPQbTRHJl7gknD/o4ACMAA='
      },
      {
        id: '3wbg49PruZeW7gI59Qy0lk',
        caption: "Pripyat's Middle School No. 3.",
        variants: [
          { src: '/galleries/chernobyl/20-51ae1f14-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/20-51ae1f14-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRnwAAABXRUJQVlA4IHAAAADwAQCdASoQAAsAAcAsJZwAD45O0ZvziUAA/v1f3fBfuyqKu8tzz2PULoEtaBoywoftpKkRfNTsXaRzxmd1AoF0QIrW0EKWNSDcj8VYvgUepEvrc0W4zjO1SHpVl3wSxavDcP4zPfEsW/h/oArfawAA'
      },
      {
        id: '2Cxwbdg42iFd8BrAlgrJ2F',
        caption: 'Gas masks litter a classroom floor and hang decoratively from the ceiling.',
        variants: [
          { src: '/galleries/chernobyl/21-b145f5be-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/21-b145f5be-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAABwAgCdASoQAAsAAcAsJZwC7AYtV2wom25LaXsAAP77nGbz1yqazZyFjoq3tvhwC9lIo5Ie8rb9NRWW+NqfSKwdbdYkov9v4UIOKY4S5dCCiQL/87o2c5hOooEz66pAAAA='
      },
      {
        id: '7enG6bv9BQtz9dHvdm5VPC',
        caption: 'Bumper cars at the Pripyat amusement park.',
        variants: [
          { src: '/galleries/chernobyl/22-8c4022f5-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/22-8c4022f5-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAADwAQCdASoQAAsAAcAsJYwCdAEOJtN130AA/q3xZ/QGkxrFvhQ9V2TRyvo/dvxYIyDLmBm0M9DmFCEXpE2W+AKi7WT3kuzTLJYdel1VXDG3vFnD9lvliIp9KFUxMpq8jwfzhAD4wAtowAAA'
      },
      {
        id: '36JjzjrNTgDFT3CC3VZRd3',
        caption: 'The park was scheduled to open on May 1, 1986, just five days after the disaster on April 26, 1986.',
        variants: [
          { src: '/galleries/chernobyl/23-9e0bf6a0-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/23-9e0bf6a0-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAADwAQCdASoQAAsAAcAsJZgCsAEQNNlOVkAA/vcufpu/FmKuwIPy4Avl8K2TREWyP1SRXdPYSu58ZalqQxt+fiiWZVSfXapTUXwSH8E2I6VehSSCy0lM/eC6cf1dEuXON/+nhocyhs6JagAA'
      },
      {
        id: '6sMdmCqgJ1yqQtUX81I4CP',
        caption: 'One of many buildings claimed by nature in the city of Pripyat.',
        variants: [
          { src: '/galleries/chernobyl/24-e95062b7-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/24-e95062b7-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAABQAgCdASoQAAsAAcAsJZACdAYvXUn51u3asAAA/vlnq+i617JKBn+beorXmF2FifOlixpCHtrwZueJJHNgaS234FACzQsxg1ThwVy31G4L2URRinIIM/RVz6A1KgtNz104ijY8xJWNyuU8Klc2SMBpem+8XwAA'
      },
      {
        id: '2SGUmFFmp1jametc44t4k5',
        caption: '',
        alt: 'Trees growing through cracked pavement in front of a hotel.',
        variants: [
          { src: '/galleries/chernobyl/25-b25bda9b-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/25-b25bda9b-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRogAAABXRUJQVlA4IHwAAAAQAgCdASoQAAsAAcAsJYgCdAYt9thYXRHAAP749SP9c+g1LKmEycrRhaHNZpCYJkd4jK/8FRmlc9WgjPeTrSS2qOVvH1OXirugchgvfjrHm/QRft5pueXQ2AVu8rQn2lT1tb0hjxZoM9CzHHdie9o1LkTiD7xrFfaKgAAA'
      },
      {
        id: '28NPsVQuYoK87EICfFwGLB',
        caption: '',
        alt: 'Purple wildflower growing beside crumbling concrete steps.',
        variants: [
          { src: '/galleries/chernobyl/26-5d814906-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/26-5d814906-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRnIAAABXRUJQVlA4IGYAAAAQAgCdASoQAAsAAcAsJZwAD46tVcBpJogAAP72zDoNMQV23GsJ2BxIRPNOv1dwybTDE10HMJpZfs13enqU8WGdmrpI7v4DXGPJom+xvTwipkniA9BPkxZlHOlu3CKwUwtIAW3i4AA='
      },
      {
        id: '38X5TR2RqiKHY4j0PkTRwR',
        caption: '',
        alt: 'Mural of a smiling figure seated on a red ball.',
        variants: [
          { src: '/galleries/chernobyl/27-1b2d07f9-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/27-1b2d07f9-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAABQAgCdASoQAAsAAcAsJQBdgMXX1ZafKJ56LAAAzj622e9GOwFOk8lKhEO15zzn71G80Gf1t/qx5qoVirYTTl7y9N00e+OmvfK9/OE8Vy4pdlqu4IlmeX729ABBIP5snxWVs8OGobk7BtCqi6AAAA=='
      },
      {
        id: '2GF8P2XS9XHgb987ay8wIp',
        caption: '',
        alt: 'Rusty metal cylinder on pavement beside an exposed stairwell.',
        variants: [
          { src: '/galleries/chernobyl/28-3d7f8d49-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/28-3d7f8d49-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAABQAgCdASoQAAsAAcAsJYwCdAYstgLCv5sXHagA/u5sGXhSRf0Z/J0lRJ6d4bxm3GJR/sOcHpl4ofWN510pvXvoEPhQVqslbBKGVQPqbkZBtb/KrsGmCEHcaxdxo+HxegnkZaG9FDQ1CQAA'
      },
      {
        id: '9geZ23bw0dCofGH9XPfrf',
        caption: '',
        alt: 'Rusty handrails lead up to a weathered doorway behind trees.',
        variants: [
          { src: '/galleries/chernobyl/29-8557f5e9-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/29-8557f5e9-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAAAQAgCdASoQAAsAAcAsJQBOgMVkmIMH/ZgAAPJvN49kdATx4oa/FmnP0TFEF6vFCiYfp2qf+bNIkNABgWenWw2qekky8JjGTBXDtbwt6lOx10wHz+6KAeeyb5x82F3n/p6eL2D3+3MGtm0J1nkwYBW05eKWaaDcf9ejnYSDYF4IUSAzDgAAAA=='
      },
      {
        id: 'Z7uvt7yQH3d5ARfyYJhN3',
        caption: '',
        alt: 'Four large portraits lean against a wall above scattered debris.',
        variants: [
          { src: '/galleries/chernobyl/30-054ba20f-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/30-054ba20f-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRngAAABXRUJQVlA4IGwAAAAwAgCdASoQAAsAAcAsJZwC7AYsZvrzcmPRtAD+uEgpof7OdwXnlccEuq4E5unh4DJfJ7KjVlj/Sr0EQllA3c2PAfvnTqEWgBU7zuNF2+YUjH26LMtdXf1u79SEELcKwYZEgOYMcs0rBghgAAA='
      },
      {
        id: '67aE4Zd1Bh39nyxyP8D9zN',
        caption: '',
        alt: 'Rusting exterior staircase against a weathered tiled wall.',
        variants: [
          { src: '/galleries/chernobyl/31-7986bcdb-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/31-7986bcdb-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRo4AAABXRUJQVlA4IIIAAABwAgCdASoQAAsAAcAsJZwCw7Yrdlb4cdJ/QiIAAP79UFlk23InJIxGIw6DhhswaiFeTs4r4Rrt/bHVFRD7lgDJfLjxCbB1lmYX97N0EvdOLvFyacVa8v4GOLP+Oc6EJC6O5/nuGT4Ps8gEN+lgxlVgZ3fW5Nrgfa0z9KZhMJLwGAAA'
      },
      {
        id: '1TDcUESQ50ZInFdvDEEBS5',
        caption: 'Various robots were used to construct the original sarcophagus in the aftermath of the disaster.',
        variants: [
          { src: '/galleries/chernobyl/32-c834af9f-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/32-c834af9f-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRpAAAABXRUJQVlA4IIQAAABQAgCdASoQAAsAAcAsJbACdAYsj2lPcDV6i0AA/vNfXmBy33EyG6OxoOvGaqUJAw8eHrmZryDoa3/u9Ek2kw8VGafXDx4CsDrL6Tl0xvk9FbyY1Vzbs7b15gxd3+IFFCty7AqpOMP9hNzL72tgeeDHFdkT8HSAM1Wq91Yyp97iAiD1AAA='
      },
      {
        id: '7AKyqszCpXFCTnSXKR9oI',
        caption: '',
        alt: 'Tracked machines and radiation warning signs behind a colorful fence.',
        variants: [
          { src: '/galleries/chernobyl/33-1f931302-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/33-1f931302-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAABQAgCdASoQAAsAAcAsJZACdAYstbXsFVK2fgAA/vfe6x7EHRLE1UZaK/oFW08/fQ7GCC0OfrD5r+6qyOi6gtrGzqKRPdp1K1Z/Y/68uKGprC7tuYqNDNuals5Wk5Ty+KYAN2KlA23X1IzKdz3+1mQhoIhEc6axJB59/FfaOrtoXXNRLtDlAV84AAA='
      },
      {
        id: '3mUvdxXctdxnwDbQKHFddT',
        caption: '',
        alt: 'Jointed metal boom on display in front of heavy vehicles.',
        variants: [
          { src: '/galleries/chernobyl/34-e29fbe07-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/34-e29fbe07-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAABQAgCdASoQAAsAAcAsJQBOgMXc5haXTpMTwQAA/veG6JdTKTcbrQL6//zCbshv99Qgi77o+7UdJlmG6FJ2GavDzFehvHzlvlre/15GFQaBZfrBPMsLlytdMVWm4gdA4RaY8F2hF9VVXEUPLAhYZJudGyLQq4AA'
      },
      {
        id: '5hQkdkzDVS8GQI2cHxSYtR',
        caption: 'The Star of Wormwood Memorial Complex commemorates the towns that were evacuated after the disaster.',
        variants: [
          { src: '/galleries/chernobyl/35-f5ea6980-960.webp', width: 960, height: 640 },
          { src: '/galleries/chernobyl/35-f5ea6980-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAAAwAgCdASoQAAsAAcAsJbACdAYrxvo3V0ss0AD+C/owt8VeIzVZzVoMGGa/wy8qs+HfmhIzNSvld6/2FMv3NMvWMhfAWY0FrS7W05S9uAgrpPuPY6SM8wP0n/a0onz2XEsma5c7y96FnVFqmNEG19YYcmO9U9sOJps2b9gAAAA='
      }
    ]
  },
  kyiv: {
    cover: {
      variants: [
        { src: '/galleries/kyiv/18-0ee075f3-960.webp', width: 960, height: 640 },
        { src: '/galleries/kyiv/18-0ee075f3-1920.webp', width: 1920, height: 1280 }
      ],
      blurDataURL:
        'data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAABwAgCdASoQAAsAAcAsJYwCdAYrdWeMK2oMI1sAAP4KjFrPBivrruXWKQD2VGo5CcRpP+vaWeyg7onNKqjGL83ZaW2vZw6vM2MW0aUK72eR+mK5qIDp2X2m4G1+OeDxYH5Pf7BMRn7fl2ddjCUoJ3InRKlNyHkK6CvmvSnAAAA='
    },
    photos: [
      {
        id: '3THbsJXFgjxO8W8nYFwIo7',
        caption:
          'A militiaman casually shares his firearm with a child on an APC parked in Maidan Square. The crowd was entirely unfazed.',
        variants: [
          { src: '/galleries/kyiv/01-a6b4ae3b-960.webp', width: 960, height: 640 },
          { src: '/galleries/kyiv/01-a6b4ae3b-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRpwAAABXRUJQVlA4IJAAAACwAgCdASoQAAsAAcAsJZQCdApgE9AYvf0OZ80uqwAA/vBNfyRIGEWz/QJWlA5ubKvMHva7xby4nXI7uRb5TIT5usEqT89u7NhAT3bRlZPXUU3eBYkfpQrq0+79bkCY6UvCLg2h1vr/qgChW2x1b5egPdzMjtaWxEELCjF9rgNnolazpZlqjdSt1n7aFZYIgAA='
      },
      {
        id: '4VXmdIoAtgRm1qG4IOIJ2K',
        caption: 'Bridge overlooking Maidan Square.',
        variants: [
          { src: '/galleries/kyiv/02-7ddacc2e-960.webp', width: 960, height: 640 },
          { src: '/galleries/kyiv/02-7ddacc2e-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRnwAAABXRUJQVlA4IHAAAABQAgCdASoQAAsAAcAsJZwCw7Ysjkye9On4K9wA/lt2DVXsccqJF0xfi11DYihMLnXUGkXxYVYPsjM65pbnyh5FKfJgN08qoEmAZ9b8sEG0NDpfRealzIUJYB7e1XsP/v8CiiSyEZfG1d4+ghhgAAAA'
      },
      {
        id: '5AnRWOIDsozA6v8ZirxE9A',
        caption: '',
        alt: 'Tires scattered along a walkway lined with globe lamps.',
        variants: [
          { src: '/galleries/kyiv/03-9e8db3e4-960.webp', width: 960, height: 640 },
          { src: '/galleries/kyiv/03-9e8db3e4-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAAAQAgCdASoQAAsAAcAsJZQCdAYpHYVZV9sAAP71Y4TsSUUTW0vlpoP99f92mBy0UgoCDBsoMZWic1Wck0Z7wzx+hZ4I9QPqXZd63l66BohFaQ9Gnmzue91KTBEbX2bCvLuwEMpz20M6m7WK9D6tJ84XzylL4tr5n/wLyYlW+XF22kiu6+tAAA=='
      },
      {
        id: '3Yx94bEg0cDHfRdvJZcvT',
        caption: 'Clock in Maidan Square.',
        variants: [
          { src: '/galleries/kyiv/04-01b29e72-960.webp', width: 960, height: 640 },
          { src: '/galleries/kyiv/04-01b29e72-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAAAwAgCdASoQAAsAAcAsJYwCdAfwBmb1Fi16eAD+9MYJf6cwpUS2ILTZs1ShR/j9syjPTg4pesG/LCFECsemew+7XjPpuHtWwTDdvy6Kt92gsgxag8VPs9u3vfQhXZp7nrl0fpQQXTFiqhQTbY9kDpWLbpsPgAAA'
      },
      {
        id: '3wO9d1r1rQHRHwOOfRdZGI',
        caption: '',
        alt: 'Memorial flowers, candles, and a cross below a hillside clock.',
        variants: [
          { src: '/galleries/kyiv/05-c22465c8-960.webp', width: 960, height: 640 },
          { src: '/galleries/kyiv/05-c22465c8-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRpQAAABXRUJQVlA4IIgAAACQAgCdASoQAAsAAcAsJYwCdEf/i1oNX/t++PyjwAD+9J+D8X0jyzIsIOoKAj3Fk+9cBvKaasOq/bQuhh8ydg1t2rhge1GR7bFD/OAzw1BjrmQGfqFbbmqRvZ/MNR9nBl/EnFvMrl7td7Q2CJwNWN2kdv3lIbtZOalsn0NZoCfZjGj88nU3JwAA'
      },
      {
        id: '19n5DhCKfaSc84cmuZnXgW',
        caption: 'A paramilitary funeral procession marches across Maidan Square.',
        variants: [
          { src: '/galleries/kyiv/06-7f19a70c-960.webp', width: 960, height: 640 },
          { src: '/galleries/kyiv/06-7f19a70c-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRpgAAABXRUJQVlA4IIwAAAAwAwCdASoQAAsAAcAsJagCdEyAVBWXoEwR8WzpGQvo2pUoAM4yIdSthTwx495OdAgAfTS/aCgrzoH7+FVqn75sZfm+oXOzH01vivo3KI2vWIEZ6JRogKw0jR+PvDb0NPB46diTngxS8CIwmhT71/lV7+4y1YvmUPS7/xSqCvc9iOsxwrr8ety+uQAAAA=='
      },
      {
        id: '248QrnUpgFWUmzUxBZ1FnP',
        caption: '',
        alt: 'People in camouflage lead a procession down a city street.',
        variants: [
          { src: '/galleries/kyiv/07-51eebf67-960.webp', width: 960, height: 640 },
          { src: '/galleries/kyiv/07-51eebf67-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAADwAQCdASoQAAsAAcAsJQBOgMXXnHSIrAAA/uJyDgxIC1v5bj7HKKhlma/zeRoxvEVX8I17xTXLeHYi0GGxpT3Vm7XV7TEWB8U+8aNZn7qNqZXPVoDOeQGWy4GGnQ6jleaBQSbOb/DfE35EvQAAAA=='
      },
      {
        id: '1Vp9O8cgagoNlhxW5odP51',
        caption:
          'Paramilitary forces occupied tents in the center of the city. Roadblocks restricted the flow of vehicular traffic in the area.',
        variants: [
          { src: '/galleries/kyiv/08-e1d89771-960.webp', width: 960, height: 640 },
          { src: '/galleries/kyiv/08-e1d89771-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAAAQAgCdASoQAAsAAcAsJZACdAYuRm+EAXgAAP3b34wabkASQIoIfyG24NfQMJmjT/OXJjTwnX6I2PotjuxRHNsxc/FTV9/Bfgl7ohIU4HfV1A9Gert872ZK+WPgSXhp59ffuRJltnn0b+SG2xHX7/6m+eyHEAAA'
      },
      {
        id: '3vyOr91f7n4Psf7BCZJpTe',
        caption: 'Workers replacing bricks that were removed during the 2014 Ukrainian revolution.',
        variants: [
          { src: '/galleries/kyiv/09-fc67a6e1-960.webp', width: 960, height: 640 },
          { src: '/galleries/kyiv/09-fc67a6e1-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAADwAQCdASoQAAsAAcAsJZwCdAYrnjCZ764A/vWiqTgBd3D+oPHQ58daxPt86bKCP0XO+GwnYn0uWXBsM/8QbAvNsv2g8d5gBNp+OpyCNkocV9CtO/dj868jN1k/Jy5DNqMvq58w0IcbVp//b2rd6MesxloDAAAA'
      },
      {
        id: '5Lyp5DtTsQ64TIkPa3oLdt',
        caption: '',
        alt: 'Ukrainian flags above a tarp shelter and paving stone barricades.',
        variants: [
          { src: '/galleries/kyiv/10-1712777c-960.webp', width: 960, height: 640 },
          { src: '/galleries/kyiv/10-1712777c-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRoAAAABXRUJQVlA4IHQAAABwAgCdASoQAAsAAcAsJQBOgMXm50/sZRccfABAAP73yQMLrSb21Z3loh7HgAVfAZzYCcyG9TTsWA+nKrjBJdIa6Nax2iPEa50IcXFYFCMLL+WXUsYRDdJuuViB0D6q91zVURQMmICMHzU1bACs651ACQAAAA=='
      },
      {
        id: '2mTM1F9Nm0dtQ1OgUkExBr',
        caption: '',
        alt: 'Tents in Maidan Square beneath a tower draped with flags.',
        variants: [
          { src: '/galleries/kyiv/11-e7bf322f-960.webp', width: 960, height: 640 },
          { src: '/galleries/kyiv/11-e7bf322f-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRoIAAABXRUJQVlA4IHYAAAAQAgCdASoQAAsAAcAsJZQCdH8AgnDEDrGMAP7imrEivHEnkOuRD/8WpKmg0iFK8WrJVL/Ewp0v7UXDsGjx04UTyXJ0G8shqYGWjZwzd24YvNKC08c/fWn/jhWt+ytHzFjQttB7DLE6qKZZGe5wjIS0k1BxYAAA'
      },
      {
        id: '4e2KchYzsejEPWxUhdtL8R',
        caption: '',
        alt: 'Pedestrians pass tire barricades beneath a bridge hung with banners.',
        variants: [
          { src: '/galleries/kyiv/12-a4909883-960.webp', width: 960, height: 640 },
          { src: '/galleries/kyiv/12-a4909883-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAACQAgCdASoQAAsAAcAsJZQCdAYtfzgyNqcWiFDOAAD+76Ms8T/OMmp6msVhuWTjXlnAWYX1YOwNmpgAn+m3878F9TJiDDvQD4b/x3Un1+rkckELxHhlWq/y3R27kqWxAZCBejogMiaohM6oTjcR/WiRgjq9OVWrk/8q8hagAAA='
      },
      {
        id: '39tfYyZonCUKD7FDrLiJDE',
        caption: 'Participants in a pro-European Union rally in Maidan Square.',
        variants: [
          { src: '/galleries/kyiv/13-37e8537e-960.webp', width: 960, height: 640 },
          { src: '/galleries/kyiv/13-37e8537e-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAACQAgCdASoQAAsAAcAsJYgCdDBKyIxMsPu3m1o6AAD+9Uw3U170B5rXN9vdtXAGKae6+B1Pzi6JE1s+EftyOawCQ2bbThLjHD0A2ZA4dfc63+QenzoyqhFO/zaBrkTt7OvGBSVLFjwPkNEplbVw8gZjXvKxw4ML0+W1X38sTjWszQYp/QgAAA=='
      },
      {
        id: '1BzM3I3Bhu2AbOKJRij73Z',
        caption: 'One of many shrines dedicated to the fallen.',
        variants: [
          { src: '/galleries/kyiv/14-a58b811a-960.webp', width: 960, height: 640 },
          { src: '/galleries/kyiv/14-a58b811a-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRpAAAABXRUJQVlA4IIQAAABQAgCdASoQAAsAAcAsJZQCdH8AgnCyjyqISIAA/vxheTzW7cSm+F9yy+mGGPqhB4Rb+4ubIG879Z0NN17xL7/Lx5o5vd8tI146V0Q0ePsc1qQ0847h08MGzPM+dUcmwhlTxvz5fqjE+2nAVPPqkuhAvEXVyNKKYSu72ryk6xI3ukgAAAA='
      },
      {
        id: '7bKyDw88OwQw3EZGdlTPIm',
        caption: '',
        alt: 'Colorful glass votive candles lined up on a stone ledge.',
        variants: [
          { src: '/galleries/kyiv/15-e7c60c46-960.webp', width: 960, height: 640 },
          { src: '/galleries/kyiv/15-e7c60c46-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRpoAAABXRUJQVlA4II4AAACwAgCdASoQAAsAAcAsJQBOhgohEDl7EkbntJRrYgAA/DPV3jDb//VvKl+oPvSeefcQuhPUc5JptqkCd3skYYqKKtRB5NS4Zc8IfhuvwvLmzB/85iW7eL7VYnxmLtja1bPPntK7HH0sLzcHT1VIpwANTkNYRaRE2sdyKbXrVmwbp12P9s/JtMW9iD6C50gA'
      },
      {
        id: '59YtW1mnAWfssz0YLRfhLU',
        caption: 'Singers in Maidan Square.',
        variants: [
          { src: '/galleries/kyiv/16-0d503f1a-960.webp', width: 960, height: 640 },
          { src: '/galleries/kyiv/16-0d503f1a-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAAAwAgCdASoQAAsAAcAsJYwCdAYs3auD2/0PAAD+/ac6t1aNjKVK9Ebns8un48xf4N/aAvL9npMzlKwT/OB2CBo3uJHzP8qqOpZWmFMHq+7qjfC+W9WlI8XU7m6hWxm3dFVDeUOPGUwMB8Hu+tVtyE3w8Mt9ul7ub/byG+ZoAAA='
      },
      {
        id: '5DNhQaOQA2pq3znt7Btp6K',
        caption: '',
        alt: 'Woman in embroidered blouse raises her arms beside an accordionist.',
        variants: [
          { src: '/galleries/kyiv/17-8c882660-960.webp', width: 960, height: 640 },
          { src: '/galleries/kyiv/17-8c882660-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRqQAAABXRUJQVlA4IJgAAACwAgCdASoQAAsAAcAsJZgCdH8AgnN1WZVmj4ooaoAA/vOs139yC0wnz87SbXO/0i7OYzPmzMAeL5iUq8ZBe/G+lvNbeztpiEyeP+y7OmWPlOCMZCY/gPvOus/JMPf8gXjHIJlPgncHwrXnLY58DQfkpBsXZr+ce/tkTETbGQULiuFsTxjVjxBfe4jk4Tw38v/k1oV8OVQAAA=='
      },
      {
        id: '1Jh2A2Fv4tGJVLMcurMouR',
        caption: '',
        alt: 'Bronze monument with a Ukrainian flag and black banner.',
        variants: [
          { src: '/galleries/kyiv/18-0ee075f3-960.webp', width: 960, height: 640 },
          { src: '/galleries/kyiv/18-0ee075f3-1920.webp', width: 1920, height: 1280 }
        ],
        blurDataURL:
          'data:image/webp;base64,UklGRooAAABXRUJQVlA4IH4AAABwAgCdASoQAAsAAcAsJYwCdAYrdWeMK2oMI1sAAP4KjFrPBivrruXWKQD2VGo5CcRpP+vaWeyg7onNKqjGL83ZaW2vZw6vM2MW0aUK72eR+mK5qIDp2X2m4G1+OeDxYH5Pf7BMRn7fl2ddjCUoJ3InRKlNyHkK6CvmvSnAAAA='
      }
    ]
  }
}

export const projectImages: Record<string, ImageVariant> = {
  gptodo: {
    src: '/projects/gptodo-e79cfce6.webp',
    width: 1600,
    height: 960
  },
  'hawaii-attorney-database': {
    src: '/projects/hawaii-attorney-database-ebbe608b.webp',
    width: 1585,
    height: 951
  },
  'hi-lane-ai': {
    src: '/projects/hi-lane-ai-7c7a6b7d.webp',
    width: 1600,
    height: 960
  },
  'myhui-ai': {
    src: '/projects/myhui-ai-1f605821.webp',
    width: 1600,
    height: 960
  }
}
