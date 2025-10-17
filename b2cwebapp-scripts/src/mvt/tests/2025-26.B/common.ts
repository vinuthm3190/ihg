import { error } from 'jquery';
declare const window: any;

export class TestOffer_2025_01 {
    TEST_ID: string;
    TEST_NAME: string;
    TEST_EXPERIENCE: string;
    IS_MOBILE: boolean = false;
    MAX_HOTEL: any;
    
    // Test related variables
    logMSG: Function;
    raiseTargetAnalyticsEvent: Function;
    analyticsTrackEvents: string[] = [];
    timer: any;
    isChangeLoadShow: boolean = false;
    isShowModel: boolean = false;
    
    // Add mutation observer reference
    crrObserver: MutationObserver | null = null;
    
    // Add flag to prevent infinite loops
    isProcessingMutation: boolean = false;
    hasInitializedGallery: boolean = false;
    
    // Analytics variables
    loaded = 'loaded';
    isLoaded: boolean = false;

    changesApplied = 'changes applied';
    photoMissing = 'photo is missing';
    apiFailMsg = 'api got failed';

    showSlickSwipesLeft: boolean = false;
    slickSwipesMsg = 'clicks photo swipes';
    userIsLoggedIn: boolean = false;

    primaryWelcomePhotoArray: string[] = [];
    primaryRoomPhotoFormatsArray: string[] = [];
    primaryAmenityPhotoFormatsArray: string[] = [];
    primaryDiningPhotoFormatsArray: string[] = [];
    primaryGroupsAndMeetingsPhotoFormatsArray: string[] = [];

    slideIndex: number = 0;

    constructor(
        private _experience: string,
        private _logMsg: Function,
        private _raiseAnalytics: Function
    ) {
        this.TEST_ID = '2025-01';
        this.TEST_NAME = 'CRR Page - Exp. B with photo gallery';
        this.TEST_EXPERIENCE = _experience;
        this.logMSG = _logMsg;
        this.raiseTargetAnalyticsEvent = _raiseAnalytics;

        this.IS_MOBILE = this.isMobile();
    }

    isMobile(): boolean {
        try {
            if (window.innerWidth <= 450) {
                return true;
            } else {
                return false;
            }
        } catch (error: any) {
            this.logMSG(
                `error in "isMobile" func and error is ${error.message}`
            );
            this.raiseTargetAnalyticsEvent(
                `error in "isMobile" func and error is ${error.message}`,
                true
            );
            return false;
        }
    }

    trackAnalytics(): void {
        try {
            let analyticsMsg: any;
            let filtered: any = this.analyticsTrackEvents.filter(function (el) {
                return el != null || el != '';
            });

            let setFromArr: any = new Set(filtered);
            filtered = Array.from(setFromArr);
            if (filtered.length > 0) {
                analyticsMsg = filtered.join('|');
                this.raiseTargetAnalyticsEvent(analyticsMsg);
                this.analyticsTrackEvents = [];
            }
        } catch (error: any) {
            this.logMSG(
                `error in trackAnalytics func and error is ${error.message}`
            );
            this.raiseTargetAnalyticsEvent(
                `error in trackAnalytics func and error is ${error.message}`,
                true
            );
        }
    }

    listenForRequiredEvents(): void {
        window.onload = (event) => {
            this.logMSG('crr page is fully loaded');
            (jQuery as any)('#applicationWrapper').removeClass('addOpacity');
        };
    }

    addParentContainor(): void {
        try {
            if (document.querySelectorAll('.tao-parent-div').length > 0) {
                this.logMSG('tao-parent-div already exists, skipping creation');
                return;
            }

            let parentMainDiv: any = document.createElement('div');
            parentMainDiv.classList.add('tao-parent-div');

            let galleryParentDiv: any = document.createElement('div');
            galleryParentDiv.classList.add('tao-gallery');
            parentMainDiv.appendChild(galleryParentDiv);

            (jQuery as any)(parentMainDiv).insertAfter('app-hotel-info-v2');
            (jQuery as any)('.tao-parent-div').css('margin-left', 'unset');
        } catch (error: any) {
            this.logMSG(
                `error in addParentContainor func and error is ${error.message}`
            );
            this.raiseTargetAnalyticsEvent(
                `error in addParentContainor func and error is ${error.message}`,
                true
            );
        }
    }

    getPhotoGalleryAPICall(): void {
        try {
            if (
                window.location.pathname.indexOf(
                    '/find-hotels/select-roomrate'
                ) != -1
            ) {
                if (this.TEST_EXPERIENCE === 'A') {
                    this.analyticsTrackEvents.push(this.loaded);
                    this.trackAnalytics();
                }
                if (this.TEST_EXPERIENCE === 'B') {
                    addOpecity();
                    let timer = 0;
                    let interval = setInterval(() => {
                        if (
                            document.querySelectorAll('app-hotel-info-v2')
                                .length > 0
                        ) {
                            this.addParentContainor();

                            if (
                                this.primaryWelcomePhotoArray.length > 0 &&
                                this.primaryRoomPhotoFormatsArray.length > 0 &&
                                this.primaryDiningPhotoFormatsArray.length > 0 &&
                                this.primaryAmenityPhotoFormatsArray.length > 0 &&
                                this.primaryGroupsAndMeetingsPhotoFormatsArray.length > 0
                            ) {
                                this.photoGalleryHTML();
                            } else {
                                this.getGalleryPhotos();
                                this.photoGalleryHTML();
                            }

                            this.injectHeaderInfo();
                            clearInterval(interval);
                        } else if (timer > 200) {
                            clearInterval(interval);
                        }
                        timer++;
                    }, 300);

                    removeOpacity();
                }

                if (this.TEST_EXPERIENCE === 'C') {
                    addOpecity();
                    let timer = 0;
                    let interval = setInterval(() => {
                        if (
                            document.querySelectorAll('app-hotel-info-v2').length > 0
                        ) {
                            this.addParentContainor();
                            this.injectHeaderInfo();
                            clearInterval(interval);
                        } else if (timer > 50) {
                            clearInterval(interval);
                        }
                        timer++;
                    }, 100);

                    if (!this.isChangeLoadShow) {
                        this.raiseTargetAnalyticsEvent(this.changesApplied, false);
                        this.isChangeLoadShow = true;
                    }

                    (jQuery as any)('#applicationWrapper').addClass('removeOpacity');
                }
            }
        } catch (error: any) {
            this.logMSG(
                `error in getPhotoGalleryAPICall func and error is ${error.message}`
            );
            this.raiseTargetAnalyticsEvent(
                `error in getPhotoGalleryAPICall func and error is ${error.message}`,
                true
            );
        }
    }

    getGalleryPhotos(): void {
        try {
            this.primaryWelcomePhotoArray = [];
            this.primaryRoomPhotoFormatsArray = [];
            this.primaryAmenityPhotoFormatsArray = [];
            this.primaryDiningPhotoFormatsArray = [];
            this.primaryGroupsAndMeetingsPhotoFormatsArray = [];

            let mvtHotelDetails: any = (window as any).mvtHotelDetails;
            let brandCode: any = mvtHotelDetails.brandCode;
            let hotelCode: any = mvtHotelDetails.hotelCode;

            let todayDate: any = new Date();
            let timer: any = todayDate.getSeconds();

            let self = this;
            let lang = 'en-US';
            let apiHostName = 'https://apis.ihg.com';
            let apiKeyValue = 'se9ym5iAzaW8pxfBjkmgbuGjJcr3Pj6Y';

            (jQuery as any).ajax({
                url:
                    apiHostName +
                    '/hotels/v1/profiles/' +
                    hotelCode +
                    '/details?brandCode=' +
                    brandCode +
                    '&fieldset=address,alternatePayments,badges,brandInfo,contact,facilities,location,marketing,media,nonRoomInventory,parking,policies,profile,reviews,room,tax,roomTypes,technology,transportation,services&ihg-language=en-us',
                type: 'GET',
                async: false,
                headers: {
                    'x-ihg-api-key': apiKeyValue,
                    'ihg-language': lang,
                },
                dataType: 'json',
                contentType: 'application/json; charset=utf-8',
                success: function (result: any) {
                    console.log('Media Api call end', timer);

                    if (typeof result === 'string') {
                        result = JSON.parse(result);
                    }
                    if (typeof result === 'object') {
                        if (
                            !!result &&
                            !!result.hotelInfo.mediaDetails.primaryPhotos
                        ) {
                            console.log(
                                'Media Api call end with result.primaryPhotos',
                                timer
                            );
                            if (
                                !!result.hotelInfo.mediaDetails.primaryPhotos
                                    .primaryWelcomePhoto
                            ) {
                                console.log(
                                    'Media Api call end with result.primaryPhotos.primaryWelcomePhoto',
                                    timer
                                );
                                self.setPhotoGallery(result);
                            }
                        } else {
                            self.analyticsTrackEvents.push('photoS not available');
                        }
                    } else {
                        self.logMSG(self.apiFailMsg);
                        self.analyticsTrackEvents.push(self.apiFailMsg);
                    }
                },
                error: function (err: any) {
                    self.logMSG(self.apiFailMsg);
                    self.analyticsTrackEvents.push(self.apiFailMsg);
                },
            });
        } catch (error: any) {
            this.logMSG(
                `error in getGalleryPhotos func and error is ${error.message}`
            );
            this.raiseTargetAnalyticsEvent(
                `error in getGalleryPhotos func and error is ${error.message}`,
                true
            );
        }
    }

    setPhotoGallery(result: any): void {
        try {
            let primaryGroupsAndMeetingsPhotoFormats: any;
            let aspectWidth = '';
            let aspectHeight = '';
            let primaryPhotoFormats: any;
            let primaryRoomPhotoFormats: any;
            let primaryAmenityPhotoFormats: any;
            let primaryDiningPhotoFormats: any;

            let primaryPhotos: any = result.hotelInfo.mediaDetails.primaryPhotos;
            if (!!primaryPhotos.primaryWelcomePhoto) {
                primaryPhotoFormats = primaryPhotos.primaryWelcomePhoto.formats;
                for (let i = 0; i < primaryPhotoFormats.length; i++) {
                    aspectWidth = primaryPhotoFormats[i].aspectWidth;
                    aspectHeight = primaryPhotoFormats[i].aspectHeight;
                    if (aspectWidth === '4' && aspectHeight === '3') {
                        this.primaryWelcomePhotoArray.push(
                            primaryPhotoFormats[i].url
                        );
                    }
                }
            }
            if (!!primaryPhotos.primaryRoomPhoto) {
                primaryRoomPhotoFormats = primaryPhotos.primaryRoomPhoto.formats;
                for (let i = 0; i < primaryRoomPhotoFormats.length; i++) {
                    aspectWidth = primaryRoomPhotoFormats[i].aspectWidth;
                    aspectHeight = primaryRoomPhotoFormats[i].aspectHeight;
                    if (aspectWidth === '4' && aspectHeight === '3') {
                        this.primaryRoomPhotoFormatsArray.push(
                            primaryRoomPhotoFormats[i].url
                        );
                    }
                }
            }
            if (!!primaryPhotos.primaryAmenityPhoto) {
                primaryAmenityPhotoFormats = primaryPhotos.primaryAmenityPhoto.formats;
                for (let i = 0; i < primaryAmenityPhotoFormats.length; i++) {
                    aspectWidth = primaryAmenityPhotoFormats[i].aspectWidth;
                    aspectHeight = primaryAmenityPhotoFormats[i].aspectHeight;
                    if (aspectWidth === '4' && aspectHeight === '3') {
                        this.primaryAmenityPhotoFormatsArray.push(
                            primaryAmenityPhotoFormats[i].url
                        );
                    }
                }
            }
            if (!!primaryPhotos.primaryDiningPhoto) {
                primaryDiningPhotoFormats = primaryPhotos.primaryDiningPhoto.formats;
                for (let i = 0; i < primaryDiningPhotoFormats.length; i++) {
                    aspectWidth = primaryDiningPhotoFormats[i].aspectWidth;
                    aspectHeight = primaryDiningPhotoFormats[i].aspectHeight;
                    if (aspectWidth === '4' && aspectHeight === '3') {
                        this.primaryDiningPhotoFormatsArray.push(
                            primaryDiningPhotoFormats[i].url
                        );
                    }
                }
            }
            if (!!primaryPhotos.primaryGroupsAndMeetingsPhoto) {
                primaryGroupsAndMeetingsPhotoFormats =
                    primaryPhotos.primaryGroupsAndMeetingsPhoto.formats;
                for (
                    let i = 0;
                    i < primaryGroupsAndMeetingsPhotoFormats.length;
                    i++
                ) {
                    aspectWidth =
                        primaryGroupsAndMeetingsPhotoFormats[i].aspectWidth;
                    aspectHeight =
                        primaryGroupsAndMeetingsPhotoFormats[i].aspectHeight;
                    if (aspectWidth === '4' && aspectHeight === '3') {
                        this.primaryGroupsAndMeetingsPhotoFormatsArray.push(
                            primaryGroupsAndMeetingsPhotoFormats[i].url
                        );
                    }
                }
            }
        } catch (error: any) {
            this.logMSG(
                `error in setPhotoGallery func and error is ${error.message}`
            );
            this.raiseTargetAnalyticsEvent(
                `error in setPhotoGallery func and error is ${error.message}`,
                true
            );
        }
    }

    photoGalleryHTML(): void {
        try {
            if (
                this.primaryWelcomePhotoArray.length == 0 ||
                this.primaryWelcomePhotoArray == undefined
            ) {
                this.logMSG(this.photoMissing);
            } else {
                (jQuery as any)('#applicationWrapper').removeClass('addOpacity');
                (jQuery as any)('#applicationWrapper').css('opacity', '1');

                // Check and fallback to welcome photo if other photos are empty
                if (
                    !this.primaryRoomPhotoFormatsArray[0] ||
                    this.primaryRoomPhotoFormatsArray[0] == ''
                ) {
                    this.primaryRoomPhotoFormatsArray[0] = this.primaryWelcomePhotoArray[0];
                }

                if (
                    !this.primaryAmenityPhotoFormatsArray[0] ||
                    this.primaryAmenityPhotoFormatsArray[0] == ''
                ) {
                    this.primaryAmenityPhotoFormatsArray[0] = this.primaryWelcomePhotoArray[0];
                }

                if (
                    !this.primaryDiningPhotoFormatsArray[0] ||
                    this.primaryDiningPhotoFormatsArray[0] == ''
                ) {
                    this.primaryDiningPhotoFormatsArray[0] = this.primaryWelcomePhotoArray[0];
                }

                if (
                    !this.primaryGroupsAndMeetingsPhotoFormatsArray[0] ||
                    this.primaryGroupsAndMeetingsPhotoFormatsArray[0] == ''
                ) {
                    this.primaryGroupsAndMeetingsPhotoFormatsArray[0] = this.primaryWelcomePhotoArray[0];
                }

                this.mobileViewGalleryNew();
            }

            if (!this.isChangeLoadShow) {
                this.raiseTargetAnalyticsEvent(this.changesApplied, false);
                this.isChangeLoadShow = true;
            }
        } catch (error: any) {
            this.logMSG(
                `error in photoGalleryHTML func and error is ${error.message}`
            );
            this.raiseTargetAnalyticsEvent(
                `error in photoGalleryHTML func and error is ${error.message}`,
                true
            );
        }
    }

    mobileViewGalleryNew(): void {
        try {
            let galleryDiv: any = document.querySelectorAll('.tao-gallery')[0];
            if (!!galleryDiv) {
                galleryDiv?.classList.add('tao-mob-gallery');

                let seeAllDiv: any = `<div id="seeall" class="tao-seeall-n tao-modal-show ">
           <span class="tao-seeAllTextlabel">See all photos</span>
             <span class="tao-span-see-all"> 
                 <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 13 13" fill="none">
                 <g clip-path="url(#clip0_2210_218)">
                 <path fill-rule="evenodd" clip-rule="evenodd" d="M7.1499 7.99999L12.6499 5.99999V2.5C12.6499 1.94772 12.2022 1.5 11.6499 1.5H1.6499C1.09762 1.5 0.649902 1.94772 0.649902 2.5V7.99999L4.1499 5.99999L7.1499 7.99999ZM9.6499 4.20001C9.6499 5.02844 8.97833 5.70001 8.1499 5.70001C7.32148 5.70001 6.6499 5.02844 6.6499 4.20001C6.6499 3.37159 7.32148 2.70001 8.1499 2.70001C8.97833 2.70001 9.6499 3.37159 9.6499 4.20001ZM0.649902 8.96875L4.1499 7L7.1499 9L12.6499 7V10.5C12.6499 11.0523 12.2022 11.5 11.6499 11.5H1.6499C1.09762 11.5 0.649902 11.0523 0.649902 10.5V8.96875Z" fill="#555555"/>
                 </g>
                 <defs>
                 <clipPath id="clip0_2210_218">
                 <rect width="12" height="12" fill="white" transform="translate(0.649902 0.5)"/>
                 </clipPath>
                 </defs>
                 </svg>
             </span>
          </div> `;

                galleryDiv.innerHTML = `
            <div id="tao-gallery-slider" class="slideshow-container" style="position:relative">
                <div class="tao-gallerySlides-hi active">
                <img class="tao-image-gallery"  src="${this.primaryWelcomePhotoArray[0]}">  
                </div>
            
                <div class="tao-gallerySlides-hi">
                <img class="tao-image-gallery"  src="${this.primaryRoomPhotoFormatsArray[0]}">  
                </div>
            
            <div class="tao-gallerySlides-hi">
            <img class="tao-image-gallery"   src="${this.primaryDiningPhotoFormatsArray[0]}">
            </div>
            
            <div class="tao-gallerySlides-hi">
            <img class="tao-image-gallery"   src="${this.primaryAmenityPhotoFormatsArray[0]}"> 
            </div> 
            
            <div class="tao-gallerySlides-hi">
            <img class="tao-image-gallery"   src="${this.primaryGroupsAndMeetingsPhotoFormatsArray[0]}"> 
             </div>   

            <div class="tao-gallerySlides-hi">
            <img  class="tao-image-gallery blurr-bg-image"   src="${this.primaryWelcomePhotoArray[0]}">  
            <div id="seeall" class="tao-blurr-bg-text tao-modal-show">See all photos</div> 
            </div> 

            <div class="tao-gallery-bullet"> 
                <span id="tao-galleryDot0" class="tao-galleryDot-hi active"></span>
                <span id="tao-galleryDot1" class="tao-galleryDot-hi"></span>
                <span id="tao-galleryDot2" class="tao-galleryDot-hi"></span>
                <span id="tao-galleryDot3" class="tao-galleryDot-hi"></span>
                <span id="tao-galleryDot4" class="tao-galleryDot-hi"></span>
                <span id="tao-galleryDot5" class="tao-galleryDot-hi"></span>    
            </div>` + seeAllDiv + `</div>`;

                if ((jQuery as any)('ihg-ui-important-announcement').length > 0) {
                    (jQuery as any)('.tao-img-seeall').addClass('tao-img-seeall-notice');
                    (jQuery as any)('.tao-blurr-bg-text').addClass('tao-blurr-bg-text-notice');
                } else {
                    (jQuery as any)('.tao-img-seeall').removeClass('tao-img-seeall-notice');
                    (jQuery as any)('.tao-blurr-bg-text').removeClass('tao-blurr-bg-text-notice');
                }

                this.callSlideShow();
                this.clickSeeAllMsgMobileView();
            }
        } catch (error: any) {
            this.logMSG(
                `error in mobileViewGallery func and error is ${error.message}`
            );
            this.raiseTargetAnalyticsEvent(
                `error in mobileViewGallery func and error is ${error.message}`,
                true
            );
        }
    }

    preloadImages(): void {
        try {
            const imagesToPreload = [
                ...this.primaryWelcomePhotoArray,
                ...this.primaryRoomPhotoFormatsArray,
                ...this.primaryDiningPhotoFormatsArray,
                ...this.primaryAmenityPhotoFormatsArray,
                ...this.primaryGroupsAndMeetingsPhotoFormatsArray
            ];

            imagesToPreload.forEach((src: string) => {
                if (src) {
                    const img = new Image();
                    img.src = src;
                }
            });
        } catch (error: any) {
            this.logMSG(`error in preloadImages: ${error.message}`);
        }
    }

    imageSwapTrack(): void {
        let self = this;
        (jQuery as any)('#tao-gallery-slider').on('touchstart', function (event: any) {
            const xClick = event.originalEvent.touches[0].pageX;
            (jQuery as any)(event.target).on('touchmove', function (event: any) {
                const xMove = event.originalEvent.touches[0].pageX;
                const sensitivityInPx = 5;
                if (Math.floor(xClick - xMove) > sensitivityInPx) {
                    self.plusSlides(1);
                    (jQuery as any)(event.target).off('touchmove');
                } else if (Math.floor(xClick - xMove) < -sensitivityInPx) {
                    self.plusSlides(-1);
                    (jQuery as any)(event.target).off('touchmove');
                }
            });
        });
    }

    callSlideShow(): void {
        let self = this;

        this.preloadImages();

        (jQuery as any)('#tao-galleryDot0').on('click', function (event: any) {
            event.preventDefault();
            self.currentSlide(1);
        });

        (jQuery as any)('#tao-galleryDot1').on('click', function (event: any) {
            event.preventDefault();
            self.currentSlide(2);
        });

        (jQuery as any)('#tao-galleryDot2').on('click', function (event: any) {
            event.preventDefault();
            self.currentSlide(3);
        });

        (jQuery as any)('#tao-galleryDot3').on('click', function (event: any) {
            event.preventDefault();
            self.currentSlide(4);
        });

        (jQuery as any)('#tao-galleryDot4').on('click', function (event: any) {
            event.preventDefault();
            self.currentSlide(5);
        });

        (jQuery as any)('#tao-galleryDot5').on('click', function (event: any) {
            event.preventDefault();
            self.currentSlide(6);
        });

        this.imageSwapTrack();
    }

    plusSlides(n: number): void {
        this.showSlides((this.slideIndex += n));
    }

    currentSlide(n: number): void {
        this.showSlides((this.slideIndex = n));
    }

    showSlides(n: number): void {
        let i: number;
        let slides: any;
        let galleryDot: any;
        
        slides = document.querySelectorAll('.tao-gallerySlides-hi');
        galleryDot = document.querySelectorAll('.tao-galleryDot-hi');

        if (n > slides.length) {
            this.slideIndex = 1;
        }
        if (n < 1) {
            this.slideIndex = slides.length;
            if (
                !!this.primaryWelcomePhotoArray[0] ||
                this.primaryWelcomePhotoArray[0] != ''
            ) {
                if (!this.showSlickSwipesLeft) {
                    this.analyticsTrackEvents.push(this.slickSwipesMsg);
                    this.showSlickSwipesLeft = true;
                }
            }
        }

        if (n > 1) {
            if (!this.showSlickSwipesLeft) {
                this.analyticsTrackEvents.push(this.slickSwipesMsg);
                this.showSlickSwipesLeft = true;
            }
        }

        for (i = 0; i < slides.length; i++) {
            slides[i].classList.remove('active');
        }

        for (i = 0; i < galleryDot.length; i++) {
            galleryDot[i].classList.remove('active');
        }

        if (slides[this.slideIndex - 1]) {
            slides[this.slideIndex - 1].classList.add('active');
        }
        if (galleryDot[this.slideIndex - 1]) {
            galleryDot[this.slideIndex - 1].classList.add('active');
        }
    }

    clickSeeAllMsgMobileView(): void {
        try {
            let self = this;

            (jQuery as any)('.tao-img-seeall').on('click touchstart ', function (event: any) {
                event.currentTarget;
                if (event.type == 'click') {
                    (jQuery as any)(self).off('touchstart');
                } else if (event.type == 'touchstart') {
                    (jQuery as any)(self).off('click');
                    self.modalShow('.tao-modal-show');
                }
            });

            (jQuery as any)('.tao-blurr-bg-text').on(
                'click touchstart ',
                function (event: any) {
                    event.currentTarget;
                    if (event.type == 'click') {
                        (jQuery as any)(self).off('touchstart');
                    } else if (event.type == 'touchstart') {
                        (jQuery as any)(self).off('click');
                        self.modalShow('.tao-modal-show');
                    }
                }
            );
        } catch (error: any) {
            this.logMSG(
                `error in clickSeeAllMsgMobileView func and error is ${error.message}`
            );
            this.raiseTargetAnalyticsEvent(
                `error in clickSeeAllMsgMobileView func and error is ${error.message}`,
                true
            );
        }
    }

    setRating(rating: number): void {
        const maxStars = 5;
        const filledPercentage = (rating / maxStars) * 100 + '%';
        document.documentElement.style.setProperty(
            '--filled-percentage',
            filledPercentage
        );
        let ratingElement = document.getElementById('rating-value');
        if (ratingElement) {
            ratingElement.textContent = rating.toFixed(1);
        }
    }

    // Clean simplified modalShow method
    modalShow(element: string): void {
        try {
            const elements = document.querySelectorAll(element);
            
            elements.forEach((el) => {
                el.addEventListener('click', () => {
                    // Find and click the app-hotel-info-v2 button
                    const hotelInfoElement = document.querySelector('app-hotel-info-v2');
                    if (hotelInfoElement) {
                        const button = hotelInfoElement.querySelector('button, [role="button"], .btn, a');
                        if (button) {
                            (button as HTMLElement).click();
                            
                            if (!this.isShowModel) {
                                this.raiseTargetAnalyticsEvent('show modal');
                                this.isShowModel = true;
                            }
                        }
                    }
                });
            });
        } catch (error: any) {
            this.logMSG(`error in modalShow func: ${error.message}`);
        }
    }

    // Updated reviewLink method to use modal scroll functionality
    reviewLink(clickElements: string, review: boolean): void {
        if (review) {
            const clickElement = document.querySelectorAll(clickElements);
            clickElement.forEach((element) => {
                element.addEventListener('click', (event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    
                    // Find and click the modal button
                    const hotelInfoElement = document.querySelector('app-hotel-info-v2');
                    if (hotelInfoElement) {
                        const button = hotelInfoElement.querySelector('button, [role="button"], .btn, a');
                        if (button) {
                            (button as HTMLElement).click();
                            
                            // Scroll to reviews section after modal opens
                            setTimeout(() => {
                                const reviewsElement = document.querySelector('.hotel-reviews-section');
                                if (reviewsElement) {
                                    console.log('Scrolling to reviews section');
                                    reviewsElement.scrollIntoView({
                                        behavior: 'smooth',
                                        block: 'start'
                                    });
                                } else {
                                    console.log('Reviews section not found, will retry...');
                                    // Retry after a longer delay
                                    setTimeout(() => {
                                        const retryReviewsElement = document.querySelector('.hotel-reviews-section');
                                        if (retryReviewsElement) {
                                            console.log('Scrolling to reviews section (retry)');
                                            retryReviewsElement.scrollIntoView({
                                                behavior: 'smooth',
                                                block: 'start'
                                            });
                                        } else {
                                            console.log('Reviews section still not found after retry');
                                        }
                                    }, 1000);
                                }
                            }, 500);
                            
                            if (!this.isShowModel) {
                                this.raiseTargetAnalyticsEvent('show modal');
                                this.isShowModel = true;
                            }
                        }
                    }
                });
            });
        }
    }

    // Enhanced helper method to check if property has specific amenities
    checkAmenityAvailability(amenities: any[]): any {
        let hasBreakfast = false;
        let hasLounge = false;
        let hasSpa = false;
        let hasPool = false;
        let hasWifi = false;
        let hasFitness = false;
        let hasBusinessCenter = false;
        let hasParking = false;
        let spaName = '';
        let loungeName = '';

        amenities.forEach((amenity: any) => {
            if (amenity.hasValues) {
                const amenityId = amenity.id.toUpperCase();
                const amenityName = amenity.name || '';

                // Enhanced breakfast detection - specifically check for BREAKFAST_INCLUDED
                if (amenityId.includes('BREAKFAST_INCLUDED')) {
                    hasBreakfast = true;
                }

                // Enhanced lounge detection
                if (amenityId.includes('LOUNGE') || amenityId.includes('EXECUTIVE_LOUNGE') || 
                    amenityId.includes('CLUB_LOUNGE') || amenityId.includes('VIP_LOUNGE')) {
                    hasLounge = true;
                    loungeName = amenityName;
                }

                // Enhanced spa detection
                if (amenityId.includes('SPA') || amenityId.includes('WELLNESS') || 
                    amenityId.includes('MASSAGE') || amenityId.includes('TREATMENT')) {
                    hasSpa = true;
                    spaName = amenityName;
                }

                // Enhanced pool detection
                if (amenityId.includes('POOL') || amenityId.includes('SWIMMING') || 
                    amenityId.includes('AQUATIC') || amenityId.includes('WATER_SPORTS')) {
                    hasPool = true;
                }

                // Additional amenity detection
                if (amenityId.includes('WIFI') || amenityId.includes('INTERNET') ||
                    amenityId.includes('WIRELESS')) {
                    hasWifi = true;
                }

                if (amenityId.includes('FITNESS') || amenityId.includes('GYM') || 
                    amenityId.includes('EXERCISE') || amenityId.includes('WORKOUT')) {
                    hasFitness = true;
                }

                if (amenityId.includes('BUSINESS') && amenityId.includes('CENTER')) {
                    hasBusinessCenter = true;
                }

                if (amenityId.includes('PARKING') || amenityId.includes('VALET') ||
                    amenityId.includes('GARAGE')) {
                    hasParking = true;
                }
            }
        });

        return {
            hasBreakfast,
            hasLounge,
            hasSpa,
            hasPool,
            hasWifi,
            hasFitness,
            hasBusinessCenter,
            hasParking,
            spaName,
            loungeName
        };
    }

    // Enhanced method to generate amenity items with conditional logic
    generateAmenityItems(hotelAddress: string, parkingInfo: string, petInfo: string, remainingAmenities: string[], amenityFeatures: any): string {
        let amenitiesHtml = '<div class="tao-amenity-item-main-mobile" id="tao-amenity-mobile">';

        // Always start with Location
        amenitiesHtml += this.buildAmenityItem(
            'location',
            'Location',
            hotelAddress,
            this.getLocationSVG()
        );

        // CONDITIONAL LOGIC: Check for variants first
        
        // 1. Lounge & Spa Variant (if BOTH are available)
        if (amenityFeatures.hasLounge && amenityFeatures.hasSpa) {
            // Add lounge
            amenitiesHtml += this.buildAmenityItem(
                'lounge',
                'Visit our exclusive lounge',
                amenityFeatures.loungeName || 'Executive lounge access',
                this.getLoungeSVG()
            );
            
            // Add spa
            amenitiesHtml += this.buildAmenityItem(
                'spa',
                amenityFeatures.spaName || 'Spa services',
                'Relaxation and wellness',
                this.getSpaSVG()
            );
            
            // Add food & drink
            amenitiesHtml += this.buildAmenityItem(
                'dining',
                'Food and drink',
                'Restaurant and bar options',
                this.getDiningSVG()
            );
        }
        // 2. Free Breakfast Variant (if available and not lounge & spa variant)
        else if (amenityFeatures.hasBreakfast) {
            amenitiesHtml += this.buildAmenityItem(
                'breakfast',
                'Free breakfast',
                'Provided by hotel',
                this.getBreakfastSVG(),
                false  // No arrow for breakfast
            );
        }

        // ALWAYS ADD: Core amenities (same for all variants)
        
        // Parking & transportation - only show if parking is available
        if (amenityFeatures.hasParking) {
            amenitiesHtml += this.buildAmenityItem(
                'parking',
                'Parking & transportation',
                'Parking available at the hotel',
                this.getParkingSVG()
            );
        }

        // Pets
        amenitiesHtml += this.buildAmenityItem(
            'pets',
            'Pets',
            petInfo,
            this.getPetsSVG()
        );

        // Amenities (with enhanced dynamic content)
        const amenitiesText = this.buildAmenitiesText(remainingAmenities, amenityFeatures);
        amenitiesHtml += this.buildAmenityItem(
            'amenities',
            'Amenities',
            amenitiesText,
            this.getAmenitiesSVG()
        );

        // Check in / Check out (always last)
        amenitiesHtml += this.buildAmenityItem(
            'checkin',
            'Check in / Check out',
            '3:00 pm / 12:00 pm',
            this.getCheckinSVG()
        );

        amenitiesHtml += '<span class="themeText more-info" style="cursor: pointer; text-decoration: underline; color: #0066cc;">More information</span></div>';
        
        return amenitiesHtml;
    }

    // Helper method to build individual amenity items
    buildAmenityItem(type: string, title: string, description: string, svg: string, showArrow: boolean = true): string {
        const arrowSvg = showArrow ? 
            `<svg class="amenity-arrow" width="8" height="12" viewBox="0 0 8 12" fill="none" xmlns="http://www.w3.org/2000/svg" style="margin-left: auto;"><path d="M1.5 1L6.5 6L1.5 11" stroke="#666" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>` : 
            '';
            
        return `<div class="amenity-item-mobile" data-amenity-type="${type}">
            ${svg}
            <p><strong>${title}</strong><br>${description}</p>
            ${arrowSvg}
        </div>`;
    }

    // Enhanced amenities text builder with intelligent prioritization
    private buildAmenitiesText(remainingAmenities: string[], amenityFeatures: any): string {
        const priorityAmenities = [];

        // Prioritize based on available features
        if (amenityFeatures.hasPool) {
            priorityAmenities.push('Pool');
        }
        
        if (amenityFeatures.hasWifi) {
            priorityAmenities.push('WiFi');
        } else {
            priorityAmenities.push('WiFi'); // Assume most hotels have WiFi
        }

        if (amenityFeatures.hasFitness) {
            priorityAmenities.push('Fitness center');
        }

        if (amenityFeatures.hasBusinessCenter) {
            priorityAmenities.push('Business center');
        }

        // Fill remaining slots with other amenities
        const otherAmenities = remainingAmenities.filter(amenity => 
            !priorityAmenities.some(priority => 
                amenity.toLowerCase().includes(priority.toLowerCase())
            )
        );

        const finalAmenities = [...priorityAmenities, ...otherAmenities].slice(0, 2);
        
        return finalAmenities.length > 0 ? 
            `${finalAmenities.join(', ')} and more` : 
            'WiFi and more';
    }

    // SVG getter methods for better organization
    private getLocationSVG(): string {
        return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M11.8613 23.2001C9.15215 23.2001 3.19995 13.9406 3.19995 9.26537C3.19995 4.5901 7.07776 0.800049 11.8613 0.800049C16.6448 0.800049 20.5226 4.5901 20.5226 9.26537C20.5226 13.9406 14.5704 23.2001 11.8613 23.2001ZM11.8613 22.08C13.8745 22.08 19.4026 13.306 19.4026 9.26536C19.4026 5.21447 16.0319 1.92005 11.8613 1.92005C7.69066 1.92005 4.31995 5.21447 4.31995 9.26536C4.31995 13.306 9.8481 22.08 11.8613 22.08ZM11.9269 13.0667C9.89753 13.0667 8.2524 11.3952 8.2524 9.33338C8.2524 7.27152 9.89753 5.60005 11.9269 5.60005C13.9563 5.60005 15.6014 7.27152 15.6014 9.33338C15.6014 11.3952 13.9563 13.0667 11.9269 13.0667ZM11.9269 11.9467C13.3337 11.9467 14.4814 10.7806 14.4814 9.33338C14.4814 7.88613 13.3337 6.72005 11.9269 6.72005C10.5201 6.72005 9.3724 7.88613 9.3724 9.33338C9.3724 10.7806 10.5201 11.9467 11.9269 11.9467Z" fill="#555555"/>
        </svg>`;
    }

    private getBreakfastSVG(): string {
        return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M23.8922 27.6268C24.2761 27.6268 24.5873 27.9337 24.5873 28.3134C24.5873 28.6945 24.2767 29 23.8922 29H1.19511C0.810626 29 0.5 28.6945 0.5 28.3134C0.5 27.9323 0.810626 27.6268 1.19511 27.6268H7.06923C6.32672 27.2283 5.64407 26.7543 5.03485 26.2099C2.99119 24.3841 1.86369 21.9642 1.86369 19.3967V12.6754C1.86316 12.6697 1.86251 12.6624 1.86167 12.6529C1.86167 12.2718 2.17229 11.9663 2.55678 11.9663H22.6471C23.0316 11.9663 23.3422 12.2718 23.3422 12.6529C23.3405 12.6678 23.3392 12.6786 23.3382 12.6867V13.2459C26.2592 13.5871 28.5 16.0379 28.5 18.9678C28.5 22.1476 25.8725 24.7331 22.6432 24.7331C22.313 24.7331 21.9694 24.6967 21.5913 24.6264C20.6979 25.8506 19.5062 26.8762 18.109 27.6268L23.8922 27.6268ZM22.6453 23.3596C25.1083 23.3596 27.1119 21.3884 27.1119 18.9675C27.1119 16.7958 25.49 14.9618 23.3404 14.6302V16.2366C23.3414 16.2446 23.3427 16.2554 23.3444 16.2704C23.3427 16.2854 23.3414 16.2961 23.3404 16.3042V19.3982C23.3404 20.7704 23.0065 22.1092 22.3746 23.3499C22.4684 23.3563 22.558 23.3596 22.6453 23.3596ZM3.25426 15.5816H21.9482V13.3388H3.25426V15.5816ZM3.25426 16.9546V19.3938C3.25426 21.5686 4.2165 23.6263 5.96771 25.1909C7.72441 26.7612 10.0805 27.6263 12.6004 27.6263C17.7591 27.6263 21.9482 23.9278 21.9482 19.3938V16.9546H3.25426ZM6.70477 9.91755C6.72655 10.2979 6.43133 10.6205 6.03821 10.6421H6.00995C5.64388 10.6421 5.33618 10.3568 5.31709 9.99307C5.19207 7.68927 6.34971 5.75421 8.0442 5.4441C8.24648 5.1119 8.29492 4.6711 8.17122 4.16921C8.00118 3.47572 7.54804 2.77409 6.89484 2.19666C6.60831 1.94437 6.58542 1.50839 6.84245 1.22601C7.09763 0.945676 7.53579 0.923429 7.8208 1.17437C8.68067 1.92996 9.28587 2.87824 9.52299 3.84616C9.7807 4.90182 9.58211 5.86394 8.9571 6.54884C8.82444 6.69497 8.63639 6.77606 8.44152 6.77606C8.43656 6.77556 8.43213 6.77511 8.42816 6.77471C7.42407 6.8494 6.61512 8.27219 6.70477 9.91755ZM12.9502 9.91755C12.972 10.2979 12.6768 10.6205 12.2837 10.6422H12.2554C11.8893 10.6422 11.5816 10.3568 11.5626 9.99323C11.4355 7.6893 12.5932 5.75414 14.2897 5.44408C14.4919 5.11188 14.5404 4.67109 14.4167 4.16921C14.2463 3.47445 13.7944 2.77307 13.1423 2.19666C12.8558 1.94437 12.8329 1.50839 13.0899 1.22601C13.3451 0.945676 13.7833 0.923429 14.0684 1.17451C14.9268 1.93061 15.5315 2.87897 15.7685 3.84616C16.0262 4.90182 15.8276 5.86394 15.2026 6.54884C15.0699 6.69497 14.8819 6.77606 14.687 6.77606C14.682 6.77556 14.6776 6.77511 14.6736 6.7747C13.6676 6.84937 12.8587 8.27205 12.9502 9.91755ZM19.1936 9.91755C19.2154 10.2979 18.9202 10.6205 18.5271 10.6421H18.4988C18.1327 10.6421 17.825 10.3568 17.806 9.99323C17.679 7.69053 18.8376 5.75463 20.5327 5.44417C20.7336 5.11143 20.7816 4.67043 20.6581 4.16921C20.488 3.47572 20.0349 2.77409 19.3817 2.19666C19.0952 1.94437 19.0723 1.50839 19.3293 1.22601C19.5845 0.945676 20.0226 0.923429 20.3076 1.17437C21.1675 1.92996 21.7727 2.87824 22.0098 3.84583C22.2695 4.90101 22.0714 5.8635 21.446 6.54884C21.3133 6.69497 21.1253 6.77606 20.9304 6.77606C20.9261 6.77553 20.9222 6.77504 20.9186 6.77459C19.9138 6.84791 19.1039 8.27132 19.1936 9.91755Z" fill="#555555"/>
        </svg>`;
    }

    private getLoungeSVG(): string {
        return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M17.3635 1.00221C17.0865 0.974076 16.8581 1.21861 16.8298 1.52206V1.58456L16.8292 4.56785L13.4829 4.56403L13.4682 4.51426C13.0354 2.19266 10.8076 0.652929 8.49483 1.08401C6.18519 1.51585 4.66164 3.73408 5.06458 6.05884C5.43577 8.07081 7.1998 9.55027 9.23503 9.55027L9.92792 9.61193C9.99262 10.6839 9.82304 11.725 9.42092 12.6523L8.5423 14.8482C8.05092 16.0754 8.01091 17.4387 8.41871 18.7246C9.28545 21.355 11.6703 23.2297 14.5072 23.5451L14.5046 27.8776L10.4591 27.8764C10.1498 27.8764 9.89735 28.1289 9.89735 28.4382C9.89735 28.7475 10.1498 29 10.4591 29H19.7133C20.0227 29 20.2751 28.7475 20.2751 28.4382C20.2751 28.1289 20.0227 27.8764 19.7133 27.8764L15.6628 27.8752L15.6669 23.4785C18.4365 23.2292 20.8517 21.361 21.721 18.7227C22.1486 17.4686 22.0999 16.0736 21.5972 14.815L20.7188 12.6195C20.0251 10.9167 20.05 8.98455 20.7815 7.26838L21.5995 5.31973C21.6772 5.16418 21.6615 4.96989 21.5716 4.82039C21.4614 4.65406 21.2956 4.56793 21.0933 4.56793L17.9531 4.56403L17.954 2.14643H24.3872C24.6965 2.14643 24.949 1.89396 24.949 1.58464C24.949 1.27608 24.6961 1.02284 24.3872 1.02284L17.3635 1.00221ZM9.26734 8.42675C7.53718 8.42675 6.1272 7.01716 6.1272 5.28661C6.1272 3.55645 7.53679 2.14647 9.26885 2.14649C10.6924 2.17936 11.9306 3.12166 12.3107 4.48473L12.33 4.56797H9.07849C8.87501 4.56797 8.67708 4.61933 8.59013 4.78899C8.4776 4.9302 8.4917 5.15866 8.57407 5.32372L9.38944 7.26669C9.56354 7.65027 9.77115 8.3883 9.77115 8.3883C9.77115 8.3883 9.62118 8.42579 9.26734 8.42675ZM19.1199 10.8328L19.135 10.9044H11.0365L11.0522 10.8328C11.1755 9.47156 10.9617 8.10081 10.4297 6.81822L9.99105 5.78276L9.93987 5.69155H20.2504L20.2121 5.7843L19.7421 6.81876C19.2102 8.10319 18.9966 9.47233 19.1199 10.8328ZM10.6522 11.9094C11.4958 11.9126 19.29 11.9126 19.29 11.9126C20.4573 14.81 21.0395 15.669 21.0395 17.2452C21.0395 19.2991 18.3951 22.57 14.9746 22.57C11.5649 22.57 9.15454 19.3872 9.15454 17.2452C9.15454 15.6713 9.66805 14.809 10.6522 11.9094Z" fill="#555555"/>
        </svg>`;
    }

    private getSpaSVG(): string {
        return `<svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14.5898 1.12823C14.8376 0.95432 15.1659 0.95733 15.4179 1.13507C15.4179 1.13507 16.0568 1.64961 16.2509 1.81866C16.8449 2.33564 17.4012 2.88338 17.9062 3.45636C19.3671 5.11034 20.2197 6.74852 20.3827 8.3255C20.4337 8.8065 20.4197 9.26543 20.3437 9.70343C21.1626 9.35544 22.0811 9.18 23.078 9.17999C24.531 9.17999 26.0678 9.55604 27.6327 10.263C28.4536 10.634 29.295 11.1094 29.703 11.4134L29.7489 11.4485C29.9799 11.6435 30.0549 11.952 29.9589 12.264C29.8768 12.534 29.6988 13.0006 29.4999 13.4612C29.1359 14.3022 28.7122 15.1015 28.2353 15.8275C26.8443 17.9514 25.1961 19.2024 23.3232 19.4544C24.4481 20.7234 25.0582 22.4085 25.1142 24.4095C25.1552 25.4705 25.0456 26.5768 24.8026 27.6878C24.7367 27.9837 24.6657 28.2648 24.5907 28.5276C24.5488 28.6715 24.5272 28.7426 24.4853 28.8665C24.4063 29.1385 24.1122 29.3499 23.8212 29.3499H23.7323C23.2274 29.3499 22.5674 29.3013 21.8925 29.2073C20.7475 29.0493 19.6861 28.7808 18.7411 28.3968C16.9812 27.6658 15.7123 26.5846 14.9853 25.1907C14.2583 26.6126 12.9873 27.6938 11.2255 28.3978C10.2696 28.7807 9.20424 29.0503 8.06632 29.2073C7.39238 29.3013 6.73724 29.3499 6.23526 29.3499H6.14737C5.84553 29.3499 5.55745 29.1287 5.48526 28.848C5.44826 28.726 5.41491 28.6025 5.37491 28.4515C5.30195 28.1686 5.23281 27.8698 5.16983 27.5569C4.85485 25.979 4.7693 24.4697 4.94327 23.1077C5.07527 22.0717 5.35688 21.1583 5.79288 20.3773C6.04587 19.9273 6.34606 19.5292 6.70304 19.1702C4.82115 18.7772 3.16738 17.5274 1.76944 15.5306C1.29144 14.8476 0.864888 14.1073 0.500888 13.3333C0.300939 12.9104 0.12591 12.4905 0.040927 12.2396C-0.0640532 11.9266 0.0359362 11.5963 0.29288 11.4163C0.69388 11.1173 1.53445 10.6436 2.35245 10.2776C3.90837 9.57871 5.44056 9.20831 6.89249 9.20831C7.89735 9.20836 8.84349 9.38765 9.68839 9.73761C9.60839 9.27361 9.5944 8.80941 9.6464 8.32941C9.79743 6.7335 10.6474 5.08684 12.1103 3.43195C12.6112 2.86506 13.1639 2.32179 13.7538 1.80987C13.9458 1.64387 14.1342 1.48817 14.3192 1.33917C14.3649 1.30344 14.3653 1.30363 14.4159 1.26495C14.5389 1.16901 14.5388 1.16816 14.5898 1.12823ZM14.9882 2.59112C12.6632 4.50712 11.2339 6.53971 11.0439 8.44171C10.9289 9.5816 11.2738 10.5458 12.1317 11.4808C12.2517 11.6017 12.3231 11.7843 12.3232 11.9612C12.3232 12.1711 12.2502 12.3534 12.1054 12.4974C11.8184 12.7794 11.3439 12.7601 11.0839 12.4671C9.93797 11.2453 8.51101 10.6214 6.86319 10.6214C5.16519 10.6214 3.32787 11.2286 1.58487 12.2806C3.12887 15.8196 5.28251 17.8362 7.93351 17.8362C8.39438 17.8362 8.8594 17.7802 9.31827 17.6693C9.70007 17.5564 10.0971 17.7833 10.1933 18.1351C10.2142 18.186 10.2144 18.1864 10.2333 18.2552C10.2393 18.3102 10.2392 18.3108 10.2382 18.3538C10.2381 18.6847 10.013 18.9703 9.6962 19.0394C8.4592 19.3534 7.58968 20.0014 7.00968 21.0374C6.07776 22.7134 6.00494 25.1195 6.66886 27.8753C11.3957 27.6893 14.2293 25.7446 14.2294 22.0638C14.2294 21.6658 14.556 21.3422 14.956 21.3421C15.356 21.3421 15.6835 21.6658 15.6835 22.0638C15.6836 24.2866 16.7712 25.8804 18.8681 26.8714C20.1371 27.4714 21.6741 27.8083 23.2441 27.8753C23.561 26.6484 23.7031 25.5065 23.6591 24.3646C23.5711 21.6746 22.4111 19.8372 20.2401 18.9202C19.9563 18.8143 19.7921 18.5687 19.7919 18.265C19.7919 18.2101 19.8003 18.1608 19.8202 18.098L19.8554 17.9974L19.8642 17.97C20.0073 17.6183 20.4386 17.4647 20.8095 17.6126C21.4712 17.8805 22.075 18.0139 22.6308 18.014C25.0268 18.014 27.1364 15.7581 28.3964 12.2571C26.4414 11.1351 24.7869 10.5931 23.0829 10.5931C21.419 10.5931 20.0266 11.1997 18.9276 12.4026C18.6727 12.6892 18.2043 12.7015 17.8944 12.4319C17.7635 12.302 17.6835 12.0956 17.6835 11.9036C17.6835 11.7526 17.7519 11.5782 17.8739 11.4202C18.7058 10.5123 19.0474 9.5486 18.9335 8.44073C18.7435 6.53973 17.3132 4.50712 14.9882 2.59112ZM14.9989 13.6556C16.6919 13.6556 18.078 15.0377 18.078 16.7366C18.078 18.4346 16.6919 19.8167 14.9989 19.8167C13.3041 19.8165 11.9228 18.4315 11.9228 16.7366C11.9228 15.0378 13.3071 13.6558 14.9989 13.6556ZM14.9989 15.1321C14.1001 15.1323 13.3935 15.8378 13.3935 16.7366C13.3935 17.6345 14.1001 18.3409 14.9989 18.3411C15.8989 18.3411 16.6064 17.6346 16.6064 16.7366C16.6063 15.8377 15.8989 15.1321 14.9989 15.1321Z" fill="#555555"/>
        </svg>`;
    }

    private getDiningSVG(): string {
        return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M9.42242 21.3334C9.42242 22.363 8.58533 23.2001 7.55575 23.2001C6.52617 23.2001 5.68908 22.363 5.68908 21.3334V10.6934C4.27062 10.4037 3.2002 9.14659 3.2002 7.64449V1.42227C3.2002 1.07811 3.47825 0.800049 3.82242 0.800049C4.16658 0.800049 4.44464 1.07811 4.44464 1.42227V7.64449C4.44464 8.67407 5.28173 9.51116 6.31131 9.51116C6.65547 9.51116 6.93353 9.78922 6.93353 10.1334V21.3334C6.93353 21.6766 7.21256 21.9556 7.55575 21.9556C7.89894 21.9556 8.17797 21.6766 8.17797 21.3334V10.1334C8.17797 9.78922 8.45603 9.51116 8.8002 9.51116C9.82977 9.51116 10.6669 8.67407 10.6669 7.64449V1.42227C10.6669 1.07811 10.9449 0.800049 11.2891 0.800049C11.6332 0.800049 11.9113 1.07811 11.9113 1.42227V7.64449C11.9113 9.14756 10.8409 10.4046 9.42242 10.6934V21.3334Z" fill="#555555"/>
        </svg>`;
    }

    private getParkingSVG(): string {
        return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 0C18.611 0 24 5.38896 24 12C24 18.6215 18.611 24 12 24C5.37846 24 3.78099e-07 18.6215 0 12C0 5.38896 5.37846 6.46795e-08 12 0ZM12 1.33887C6.09642 1.33903 1.32812 6.09638 1.32812 12C1.32835 17.9034 6.09687 22.6717 12 22.6719C17.9033 22.6719 22.6609 17.9032 22.6611 12C22.6611 6.09659 17.9034 1.33887 12 1.33887ZM13.2266 6.40039C15.2851 6.40039 16.96 8.01085 16.96 9.99023C16.9597 11.9694 15.285 13.5791 13.2266 13.5791H9.49316V17.5996H8V6.40039H13.2266ZM9.49316 7.83594V12.1436H13.2266C14.4617 12.1436 15.4668 11.1769 15.4668 9.98926C15.4665 8.80184 14.4615 7.83594 13.2266 7.83594H9.49316Z" fill="#555555"/>
        </svg>`;
    }

    private getPetsSVG(): string {
        return `<svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M20.1044 27.4995C19.1594 27.4995 18.3014 26.9865 17.4714 26.4905C16.6734 26.0125 15.8484 25.5195 15.0124 25.5195C14.1764 25.5195 13.3574 26.0125 12.5654 26.4905C11.7434 26.9865 10.8914 27.4995 9.94639 27.4995C7.78339 27.4995 6.08739 25.3205 6.08739 22.5405C6.08739 18.5825 10.2574 12.0365 15.0104 12.0365C19.7764 12.0365 23.9584 18.5845 23.9584 22.5405C23.9614 25.3205 22.2664 27.4995 20.1044 27.4995ZM15.0124 23.9185C16.3084 23.9185 17.3804 24.5605 18.3264 25.1255C18.9924 25.5245 19.6204 25.8995 20.1044 25.8995C21.3074 25.8995 22.3244 24.3605 22.3244 22.5405C22.3244 19.0245 18.4034 13.6355 15.0124 13.6355C11.6334 13.6355 7.72439 19.0235 7.72439 22.5405C7.72439 24.3605 8.74239 25.8995 9.94639 25.8995C10.4264 25.8995 11.0474 25.5245 11.7064 25.1285C12.6464 24.5615 13.7124 23.9185 15.0124 23.9185ZM19.1324 10.4305C18.8844 10.4305 18.6354 10.3985 18.3954 10.3355C17.4664 10.0945 16.7034 9.38951 16.2994 8.40551C15.9214 7.48551 15.8734 6.39551 16.1654 5.33551C16.7034 3.37251 18.2454 2.00051 19.9144 2.00051C20.1644 2.00051 20.4134 2.03151 20.6534 2.09451C22.5054 2.58051 23.5054 4.82351 22.8824 7.09451C22.3424 9.05951 20.8024 10.4305 19.1324 10.4305ZM19.9534 3.33751C18.9624 3.33751 17.9364 4.35351 17.5674 5.70151C17.3504 6.48951 17.3794 7.31551 17.6464 7.96651C17.7834 8.29851 18.1074 8.87851 18.7474 9.04551C19.8184 9.32751 21.0654 8.23351 21.4784 6.72651C21.8994 5.18951 21.3604 3.65751 20.3004 3.38051C20.1874 3.35251 20.0714 3.33751 19.9534 3.33751ZM26.0664 17.0495C25.8164 17.0495 25.5694 17.0185 25.3284 16.9555C23.4764 16.4715 22.4764 14.2275 23.0974 11.9555C23.6354 9.99051 25.1774 8.61951 26.8464 8.61951C27.0974 8.61951 27.3434 8.65151 27.5844 8.71451C29.4364 9.19851 30.4374 11.4405 29.8154 13.7145C29.2774 15.6795 27.7354 17.0495 26.0664 17.0495ZM26.8864 9.95651C25.8934 9.95651 24.8694 10.9735 24.5004 12.3225C24.0804 13.8585 24.6204 15.3915 25.6794 15.6685C26.7314 15.9435 27.9984 14.8565 28.4124 13.3475C28.8324 11.8115 28.2924 10.2785 27.2324 10.0015C27.1214 9.97351 27.0044 9.95651 26.8864 9.95651ZM10.8944 10.4305C9.22539 10.4305 7.68339 9.05851 7.14639 7.09451C6.85539 6.03451 6.90239 4.94351 7.28039 4.02551C7.68339 3.04051 8.44739 2.33751 9.37539 2.09451C9.61639 2.03151 9.86539 1.99951 10.1154 1.99951C11.7864 1.99951 13.3264 3.37051 13.8654 5.33551C14.1564 6.39551 14.1084 7.48551 13.7314 8.40551C13.3264 9.39051 12.5634 10.0945 11.6354 10.3355C11.3934 10.3975 11.1434 10.4305 10.8944 10.4305ZM10.0734 3.33751C9.95539 3.33751 9.83839 3.35251 9.72739 3.38151C9.08739 3.55051 8.76339 4.13051 8.62639 4.46051C8.36039 5.11051 8.33139 5.93751 8.54739 6.72751C8.91639 8.07451 9.94139 9.09151 10.9314 9.09151C11.0494 9.09151 11.1664 9.07651 11.2784 9.04651C11.9184 8.87851 12.2424 8.29951 12.3784 7.96851C12.6454 7.31751 12.6734 6.49151 12.4584 5.70051C12.0894 4.35451 11.0634 3.33751 10.0734 3.33751ZM3.93839 16.7585C2.26739 16.7585 0.72539 15.3865 0.18839 13.4215C-0.10261 12.3615 -0.0546102 11.2725 0.32239 10.3535C0.72539 9.36951 1.49039 8.66451 2.41739 8.42151C2.65939 8.35851 2.90639 8.32751 3.15639 8.32751C4.82739 8.32751 6.36839 9.69951 6.90739 11.6625C7.52839 13.9355 6.52839 16.1775 4.67639 16.6625C4.43739 16.7275 4.18839 16.7585 3.93839 16.7585ZM3.11739 9.66551C2.99939 9.66551 2.88139 9.68151 2.77039 9.71051C2.13039 9.87851 1.80739 10.4595 1.67139 10.7895C1.40539 11.4385 1.37639 12.2665 1.59239 13.0545C2.00539 14.5635 3.26139 15.6485 4.32539 15.3775C5.38439 15.0985 5.92439 13.5655 5.50439 12.0315C5.13439 10.6825 4.10939 9.66551 3.11739 9.66551Z" fill="#555555"/>
            </svg>`;
    }

    private getAmenitiesSVG(): string {
        return `<svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M23.2497 1C23.9211 1 24.5403 1.39325 24.7854 1.97407C24.9922 1.97726 25.0028 1.97833 25.3854 1.97833H25.6167C25.687 1.69272 25.9439 1.4849 26.2497 1.4849H27.9677C29.0909 1.4849 30 2.39609 30 3.51723V3.86572C30 4.98899 29.0909 5.89911 27.9677 5.89911H26.2487C25.9492 5.89911 25.6806 5.67638 25.6156 5.41421H24.9709V27.2902C24.9709 28.0693 24.3378 28.7012 23.5588 28.7012H6.44121C5.6611 28.7012 5.0302 28.0693 5.0302 27.2902V5.41421H4.37904C4.3119 5.68703 4.04867 5.89911 3.73961 5.89911H2.03233C0.910128 5.89911 3.73175e-06 4.98899 3.73175e-06 3.86572V3.51723C-0.00212771 2.39609 0.909062 1.4849 2.03233 1.4849H3.73642C4.04441 1.4849 4.31404 1.70231 4.38118 1.97407C4.47496 1.97407 4.08917 1.97513 4.53357 1.97513L4.90871 1.9762C4.90338 1.97726 5.18899 1.98579 5.17514 2.0444C5.44583 1.41243 6.06501 1 6.75027 1H23.2497ZM23.5258 26.3439H6.47425C6.47425 26.7222 6.77158 27.0291 7.13713 27.0291H22.8639C23.2284 27.0291 23.5258 26.7222 23.5258 26.3439ZM23.5258 3.3595C23.5258 2.98117 23.2274 2.67424 22.8629 2.67424H7.13606C6.77052 2.67424 6.47425 2.98117 6.47425 3.3595V10.3794V25.1119H23.5258V18.092V3.3595ZM9.17904 4.40071C8.76448 4.40071 8.42878 4.73641 8.42878 5.14991V21.6973C8.42878 22.1119 8.76448 22.4487 9.17904 22.4487C9.59467 22.4487 9.92931 22.1119 9.92931 21.6973V5.14991C9.92931 4.73641 9.59467 4.40071 9.17904 4.40071ZM28.3087 2.72966H26.8327V4.65542H28.3087C28.556 4.65542 28.7584 4.454 28.7584 4.20568V3.1794C28.7584 2.93108 28.556 2.72966 28.3087 2.72966ZM3.16732 2.72966H1.6913C1.44299 2.72966 1.24263 2.93108 1.24263 3.1794V4.20462C1.24263 4.454 1.44299 4.65542 1.6913 4.65542H3.16732V2.72966ZM24.9698 4.31652H25.5879V3.07282H24.9698V4.31652ZM4.41208 4.31226H5.02913V3.06856H4.41208V4.31226Z" fill="#555555"/>
        </svg>`;
    }

    private getCheckinSVG(): string {
        return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6.10474 18.3906C6.21132 18.3907 6.32032 18.4052 6.43872 18.4336C6.66824 18.489 6.88412 18.6025 7.05981 18.7607C7.35967 19.0306 7.53247 19.4156 7.53247 19.8184V22.5723C7.53246 23.3455 6.92465 23.9708 6.15063 23.9961L4.22778 24C4.12414 24 4.01898 23.9871 3.89478 23.957C3.66461 23.9017 3.44913 23.7898 3.27271 23.6309C2.97275 23.3626 2.80005 22.9759 2.80005 22.5723V19.8184C2.80005 19.0461 3.4061 18.421 4.17993 18.3955C4.18231 18.3955 4.19501 18.3938 6.10474 18.3906ZM19.717 2.60352C20.0296 2.60353 20.33 2.67576 20.6331 2.83008C21.1149 3.08408 21.4686 3.50935 21.6301 4.02832C21.7916 4.54829 21.7408 5.10084 21.4875 5.58203C20.784 6.91942 20.1132 7.95276 19.4944 8.65234C18.6713 9.58461 17.7956 10.3101 16.8918 10.8135C16.5128 11.0247 16.1566 11.1845 15.8069 11.3008L15.0159 23.4004C15.0159 23.7192 14.7556 23.9803 14.4368 23.9805C14.117 23.9805 13.8567 23.7193 13.8567 23.4004L14.6477 10.8594C14.6478 10.5865 14.835 10.3543 15.1008 10.2949C15.4861 10.2079 15.8878 10.046 16.3284 9.80078C17.1166 9.36156 17.8902 8.71808 18.6262 7.88477C19.1834 7.25399 19.8011 6.29799 20.4612 5.04199C20.5712 4.83464 20.5924 4.59702 20.5227 4.37305C20.4531 4.14907 20.3001 3.96553 20.0833 3.85156C19.9677 3.79303 19.8442 3.7627 19.7161 3.7627C19.4091 3.76273 19.1327 3.93212 18.9934 4.20508C18.566 5.04242 18.1188 5.73174 17.6653 6.25488C16.5447 7.54406 15.27 8.34562 14.3401 8.3457H9.87817C7.51734 8.3457 5.95676 10.5635 4.49341 15.999C4.39369 16.3694 4.50715 16.7333 4.77466 16.9043C4.9139 16.9944 5.06552 17.0371 5.2356 17.0371C5.30346 17.0371 5.37593 17.03 5.44458 17.0166C5.74918 16.9414 5.99826 16.7149 6.03638 16.4775C6.45425 13.8856 7.82744 10.9598 8.65845 10.3828C8.75648 10.3149 8.8704 10.2783 8.98657 10.2783C9.30701 10.2783 9.56845 10.5398 9.5686 10.8594L10.3596 23.4004C10.3596 23.7193 10.0993 23.9805 9.77954 23.9805C9.46067 23.9804 9.20044 23.7193 9.20044 23.4004L8.40942 12.7842C7.93381 13.79 7.41283 15.2226 7.18091 16.6621C7.1105 17.102 6.9053 17.4623 6.60474 17.6768C6.40134 17.8224 5.96889 18.0654 5.35474 18.0654C4.97966 18.0654 4.57617 17.9983 4.27466 17.8867C4.08155 17.8139 3.93413 17.7261 3.83521 17.624C3.36195 17.1365 3.18512 16.3985 3.37427 15.6973C4.74897 10.5887 6.38248 7.18652 9.87817 7.18652H14.3401C14.8269 7.18641 15.8258 6.60521 16.7913 5.49414C17.1829 5.04227 17.5766 4.43197 17.9612 3.67871C18.3 3.01571 18.9724 2.60352 19.717 2.60352ZM12.1165 17.5957C12.4796 17.5957 12.7754 17.8918 12.7756 18.2549V23.3203C12.7756 23.6836 12.4797 23.9795 12.1165 23.9795C11.7533 23.9793 11.4573 23.6835 11.4573 23.3203V18.2549C11.4575 17.8919 11.7535 17.5959 12.1165 17.5957ZM4.22681 19.4727C4.05753 19.4728 3.92017 19.6092 3.92017 19.7793V22.6123C3.92043 22.7814 4.05769 22.9188 4.22681 22.9189H6.10474C6.27394 22.9189 6.41209 22.7815 6.41235 22.6123V19.7793C6.41235 19.6091 6.2741 19.4727 6.10474 19.4727H4.22681ZM11.9368 0C13.7958 0 15.3079 1.51183 15.3079 3.37012C15.3078 5.22911 13.7958 6.74023 11.9368 6.74023C10.0779 6.74007 8.56675 5.22901 8.56665 3.37012C8.56665 1.51193 10.0778 0.000166924 11.9368 0ZM11.9368 1.21094C10.7466 1.2111 9.77759 2.1799 9.77759 3.37012C9.77769 4.56104 10.7467 5.52913 11.9368 5.5293C13.1278 5.5293 14.0968 4.56114 14.0969 3.37012C14.0969 2.1798 13.1279 1.21094 11.9368 1.21094Z" fill="#555555"/>
        </svg>`;
    }

    // Clean analytics tracking for amenity interactions
    trackAmenityInteraction(amenityType: string): void {
        try {
            const eventName = `amenity_${amenityType}_clicked`;
            this.analyticsTrackEvents.push(eventName);
            this.trackAnalytics();
        } catch (error: any) {
            this.logMSG(`Error tracking amenity interaction: ${error.message}`);
        }
    }

    // Clean amenity tracking method - only handles analytics
    addAmenityTracking(): void {
        try {
            const amenityItems = document.querySelectorAll('.amenity-item-mobile[data-amenity-type]');
            
            amenityItems.forEach((item: Element) => {
                const amenityType = (item as HTMLElement).dataset.amenityType;
                if (amenityType) {
                    const trackingHandler = (event: Event) => {
                        this.trackAmenityInteraction(amenityType);
                        
                        if (amenityType === 'location') {
                            this.raiseTargetAnalyticsEvent('location_clicked_for_map');
                        }
                    };
                    
                    item.addEventListener('click', trackingHandler);
                }
            });
        } catch (error: any) {
            this.logMSG(`Error adding amenity tracking: ${error.message}`);
        }
    }

    getAmenityOrder(variant: string): string[] {
        const orders = {
            'control': ['location', 'parking', 'pets', 'amenities', 'checkin'],
            'feature_first': ['location', 'breakfast', 'lounge', 'spa', 'parking', 'pets', 'amenities', 'checkin'],
            'essentials_first': ['location', 'parking', 'amenities', 'breakfast', 'checkin']
        };
        return orders[variant] || orders['control'];
    }

    // Clean modal click implementation
    clickMoreInfoHotel(): void {
        try {
            // Find the modal trigger button in app-hotel-info-v2
            const findModalButton = () => {
                const hotelInfoElement = document.querySelector('app-hotel-info-v2');
                if (hotelInfoElement) {
                    const possibleButtons = hotelInfoElement.querySelectorAll('button, [role="button"], .btn, a');
                    return possibleButtons.length > 0 ? possibleButtons[0] : null;
                }
                return null;
            };

            const modalButton = findModalButton();
            
            if (!modalButton) {
                return;
            }

            // Function to trigger modal with specific scroll target
            const triggerModal = (event: Event, scrollTargets: string[] = []) => {
                event.preventDefault();
                event.stopPropagation();
                
                // Simply click the modal button
                (modalButton as HTMLElement).click();
                
                // If there are scroll targets, try to find and scroll to one of them
                if (scrollTargets.length > 0) {
                    setTimeout(() => {
                        let targetElement = null;
                        
                        // Try each selector until we find one that exists
                        for (const target of scrollTargets) {
                            targetElement = document.querySelector(target);
                            if (targetElement) {
                                break;
                            }
                        }
                        
                        if (targetElement) {
                            targetElement.scrollIntoView({
                                behavior: 'smooth',
                                block: 'start'
                            });
                        } else {
                            // Retry after a longer delay
                            setTimeout(() => {
                                let retryElement = null;
                                
                                for (const target of scrollTargets) {
                                    retryElement = document.querySelector(target);
                                    if (retryElement) {
                                        break;
                                    }
                                }
                                
                                if (retryElement) {
                                    retryElement.scrollIntoView({
                                        behavior: 'smooth',
                                        block: 'start'
                                    });
                                }
                            }, 1000);
                        }
                    }, 500);
                }
                
                // Track analytics
                if (!this.isShowModel) {
                    this.raiseTargetAnalyticsEvent('show modal');
                    this.isShowModel = true;
                }
            };

            // Add click handlers to elements
            const setupClickHandler = (selector: string, scrollTargets: string[] = [], addVisualStyling: boolean = true) => {
                const elements = document.querySelectorAll(selector);
                
                elements.forEach((element) => {
                    element.addEventListener('click', (event) => triggerModal(event, scrollTargets));
                    
                    if (addVisualStyling) {
                        (element as HTMLElement).style.cursor = 'pointer';
                        (element as HTMLElement).style.textDecoration = 'underline';
                        (element as HTMLElement).style.color = '#0066cc';
                    } else {
                        (element as HTMLElement).style.cursor = 'pointer';
                    }
                });
            };

            // Setup click handlers for different elements with their scroll targets (class selectors only)
            setupClickHandler('.themeText.more-info', [], true);
            setupClickHandler('.amenity-item-mobile[data-amenity-type="location"]', ['.map-destination-container'], false);
            setupClickHandler('.amenity-item-mobile[data-amenity-type="parking"]', ['.parking-policy'], false);
            setupClickHandler('.amenity-item-mobile[data-amenity-type="pets"]', ['.pet-policy'], false);
            setupClickHandler('.amenity-item-mobile[data-amenity-type="amenities"]', ['.amenities'], false);

        } catch (error: any) {
            this.logMSG(`error in "clickMoreInfoHotel" func and error is ${error.message}`);
            this.raiseTargetAnalyticsEvent(`error in "clickMoreInfoHotel" func and error is ${error.message}`, true);
        }
    }

    // Updated injectHeaderInfo method with better timing
    injectHeaderInfo(): void {
        let headerElement = document.querySelectorAll('.tao-gallery');
        if (headerElement.length > 0) {
            let mvtHotelDetails: any = (window as any).mvtHotelDetails;
            let hotelname =
                mvtHotelDetails.brandName + ' ' + mvtHotelDetails.hotelName;
            let hotelAddress =
                mvtHotelDetails.addressDescription +
                ', ' +
                mvtHotelDetails.addressCityName +
                ', ' +
                mvtHotelDetails.addressStateName +
                ' ' +
                mvtHotelDetails.addressZipCode +
                ' ' +
                mvtHotelDetails.addressCountryName;
            let hoteReviews = mvtHotelDetails.numberOfReviews;
            let hotelRatings = mvtHotelDetails.averageReviewsScore;
            let ameneties = mvtHotelDetails.facilities;
            
            if (hotelRatings) {
                hotelRatings = parseFloat(hotelRatings.toFixed(1));
            } else {
                hotelRatings = 0;
            }
            
            if (!mvtHotelDetails.numberOfReviews) {
                hoteReviews = 'No ';
            }

            this.setRating(hotelRatings);

            // Mobile header injection - CHECK IF ALREADY EXISTS
            if (
                document.querySelectorAll('.tao-hotel-details-info-mobile')
                    .length < 1
            ) {
                var htmlMobileInject =
                    '<div class="tao-hotel-details-info-mobile" id="tao-mobile"><div class="tao-room-name-mobile">' +
                    hotelname +
                    '</div><div class="review-main-mobile"><div class="stars-mobile"></div><span class="rating-mobile" id="rating-value">' +
                    hotelRatings +
                    '</span><div class="themeText reviewText">' +
                    hoteReviews +
                    ' reviews</div></div></div>';
                
                let mobileHeaderElement =
                    document.querySelectorAll('.tao-parent-div');

                // Insert hotel details AFTER the gallery
                let galleryElement = mobileHeaderElement[0].querySelector('.tao-gallery');
                if (galleryElement) {
                    galleryElement.insertAdjacentHTML('afterend', htmlMobileInject);
                } else {
                    mobileHeaderElement[0].insertAdjacentHTML('beforeend', htmlMobileInject);
                }

                let hotelInfo = '';
                let parkingInfo = '';
                let petInfo = 'Not Allowed';
                let remainingAmenities = new Array();
                
                ameneties.forEach((amenity: any) => {
                    if (amenity.hasValues) {
                        if (amenity.id.indexOf('RESTAURANTS') > -1) {
                            hotelInfo = amenity.name;
                        } else if (amenity.id.indexOf('PARKING') > -1) {
                            parkingInfo = amenity.name;
                        } else if (amenity.id.indexOf('NO_PETS_ALLOWED') > -1) {
                            petInfo = 'Not Allowed';
                        } else if (amenity.id.indexOf('PETS_ALLOWED') > -1) {
                            petInfo = 'Allowed';
                        } else {
                            remainingAmenities.push(amenity.name);
                        }
                    }
                });

                // Check amenity availability for dynamic rendering
                const amenityFeatures = this.checkAmenityAvailability(ameneties);

                // CHECK IF AMENITIES ALREADY INJECTED
                if (document.querySelectorAll('.tao-amenity-item-main-mobile').length < 1) {
                    const amenitiesHtml = this.generateAmenityItems(
                        hotelAddress, 
                        parkingInfo, 
                        petInfo, 
                        remainingAmenities, 
                        amenityFeatures
                    );

                    mobileHeaderElement[0].insertAdjacentHTML('beforeend', amenitiesHtml);

                    // IMPORTANT: Add click handlers AFTER the DOM is updated
                    setTimeout(() => {
                        // First setup amenity tracking
                        this.addAmenityTracking();
                        
                        // Then setup modal click handlers
                        this.clickMoreInfoHotel();
                    }, 100);
                }

                let hotelNameLength: any = (jQuery as any)(
                    '.tao-room-name-mobile'
                ).text().length;
                if (hotelNameLength > 21) {
                    (jQuery as any)('.tao-parent-div').addClass('tao-hotel-name-mob');
                } else {
                    (jQuery as any)('.tao-parent-div').addClass(
                        'tao-hotel-name-mob-short'
                    );
                }

                (jQuery as any)('#applicationWrapper').css('opacity', '1');
            }

            this.modalShow('.tao-modal-show');
            this.modalShow('.tao-amenity-item-main-mobile .more-info');

            if (!mvtHotelDetails.numberOfReviews) {
                (jQuery as any)('.review-main').addClass('tao-no-reviews');
                (jQuery as any)('.review-main-mobile').addClass('tao-no-reviews');
                (jQuery as any)('.tao-review-main').addClass('tao-no-reviews');
                this.reviewLink('.reviewText', false);
            } else {
                this.reviewLink('.reviewText', true);
            }
            (jQuery as any)('#applicationWrapper').css('opacity', '1');
        }
    }

    checkLoginState(): boolean {
        try {
            let loginType: any = (window as any).trackingJson.loginType;
            let userIsLoggedIn: boolean = false;
            if (loginType === 'explicit' || loginType === 'EXPLICIT') {
                userIsLoggedIn = true;
            }
            if (loginType === 'implicit' || loginType === 'IMPLICIT') {
                userIsLoggedIn = false;
            }
            if (loginType === 'anonymous' || loginType === 'ANONYMOUS') {
                userIsLoggedIn = false;
            }

            return userIsLoggedIn;
        } catch (error: any) {
            this.logMSG(
                `error in "checkLoginState" func and error is ${error.message}`
            );
            this.raiseTargetAnalyticsEvent(
                `error in "checkLoginState" func and error is ${error.message}`,
                true
            );
            return false;
        }
    }

    observeCRRLoginPage(): void {
        try {
            let targetEle: any;
            targetEle = document.querySelector('app-room-rate-container');

            if (
                !targetEle ||
                targetEle.length == 0 ||
                targetEle == null ||
                targetEle == undefined
            ) {
                return;
            }

            const config: MutationObserverInit = {
                attributes: true,
                childList: true,
                subtree: true,
                characterData: true,
            };

            if (this.crrObserver) {
                this.crrObserver.disconnect();
            }

            const callback = (mutations: any, observer: any) => {
                if (this.timer != undefined) {
                    clearTimeout(this.timer);
                }

                if (location.pathname.indexOf('/find-hotels/hotel-search') != -1) {
                    this.primaryWelcomePhotoArray = [];
                    this.primaryRoomPhotoFormatsArray = [];
                    this.primaryDiningPhotoFormatsArray = [];
                    this.primaryAmenityPhotoFormatsArray = [];
                    this.primaryGroupsAndMeetingsPhotoFormatsArray = [];
                    
                    if (this.crrObserver) {
                        this.crrObserver.disconnect();
                        this.crrObserver = null;
                    }
                    return;
                }

                if (location.pathname.indexOf('/find-hotels/select-roomrate') == -1) {
                    return;
                }

                this.timer = setTimeout(() => {
                    if (document.querySelectorAll('app-hotel-info-v2').length > 0) {
                        this.getPhotoGalleryAPICall();
                    }
                }, 800);
            };

            this.crrObserver = new MutationObserver(callback);
            this.crrObserver.observe(targetEle, config);
        } catch (error: any) {
            this.logMSG(
                `error in "observeCRRLoginPage" func and error is ${error}`
            );
            this.raiseTargetAnalyticsEvent(
                `error in "observeCRRLoginPage" func and error is ${error}`,
                true
            );
        }
    }

    executeTest(): void {
        try {
            removeOpacity();

            if (!this.isLoaded) {
                this.analyticsTrackEvents.push(this.loaded);
                this.isLoaded = true;
            }

            let timer = 0;
            let interval = setInterval(() => {
                if (document.querySelectorAll('app-hotel-info-v2').length > 0) {
                    this.getPhotoGalleryAPICall();
                    
                    if (!this.crrObserver && location.pathname.indexOf('/find-hotels/select-roomrate') != -1) {
                        this.observeCRRLoginPage();
                    }
                    
                    clearInterval(interval);
                } else if (timer > 200) {
                    clearInterval(interval);
                }
                timer++;
            }, 300);

            this.trackAnalytics();
            this.listenForRequiredEvents();
        } catch (error: any) {
            this.logMSG(
                `error in executeTest func and error is ${error.message}`
            );
            this.raiseTargetAnalyticsEvent(
                `error in executeTest func and error is ${error.message}`,
                true
            );
            setTimeout(() => {
                removeOpacity();
            }, 1000);
        }
    }
}

// Utility functions with improved opacity handling
function addOpecity(): void {
    try {
        let addOpacityParent: any = document.querySelector(
            '#applicationWrapper'
        );
        
        if (addOpacityParent && !addOpacityParent.classList.contains('addOpacity')) {
            addOpacityParent.classList.add('addOpacity');
            addOpacityParent.classList.remove('removeOpacity');
        }
    } catch (error) {
        // error handling
    }
}

function removeOpacity(): void {
    try {
        let addOpacityParent: any = document.querySelector(
            '#applicationWrapper'
        );
        
        if (addOpacityParent && !addOpacityParent.classList.contains('removeOpacity')) {
            addOpacityParent.classList.remove('addOpacity');
            addOpacityParent.classList.add('removeOpacity');
            
            let galleryElement = document.querySelector('.tao-gallery');
            if (galleryElement) {
                (galleryElement as HTMLElement).style.opacity = '1';
            }
        }
    } catch (error) {
        // error handling
    }
}

export const isCRRPageReady = function (): boolean {
    try {
        if (
            typeof (jQuery as any) == 'function' &&
            location.pathname.indexOf('/find-hotels/select-roomrate') != -1 &&
            !!(window as any).mvtHotelDetails &&
            document.querySelectorAll('app-hotel-info-v2').length > 0
        ) {
            (jQuery as any)('#applicationWrapper').addClass('addOpacity');
            return true;
        } else {
            (jQuery as any)('#applicationWrapper').removeClass('addOpacity');
            (jQuery as any)('#applicationWrapper').addClass('removeOpacity');
            return false;
        }
    } catch (error) {
        return false;
    }
};