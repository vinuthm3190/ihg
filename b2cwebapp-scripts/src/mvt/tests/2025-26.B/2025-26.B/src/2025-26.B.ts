import { PollUtil } from '../../../COMMON/src/PollUtil';
import { TrackingMetricUtil } from '../../../COMMON/src/TrackingMetricUtil';
// import { TestOffer_2025_01, isCRRPageReady } from '../../common';
import { TestOffer_2025_01, isCRRPageReady } from '../../common';

let pollUtil = new PollUtil('2025-26', 'B', 'CRR Page with Photo gallery');
let trackingMetricUtil = new TrackingMetricUtil(  
    '2025-26',
    'B',
    'CRR Page with photo gallery'
);

function logMSG(message: any): void {
    let msg = '**target 2025-26-Exp-B-TAO-';  
    console.log(msg, message);
}
function raiseTargetAnalyticsEvent(message: string, isFailed: boolean): void {
    if (isFailed) {
        logMSG('raising failed event for 2025-26.B with message : ' + message);
        trackingMetricUtil.activityFailed('Exp B', '2025-26', message);
    } else {
        logMSG('raising success event for 2025-26.B with message : ' + message); 
        trackingMetricUtil.activitySuccess('Exp B', '2025-26', message);
    }
}
class TestOffer_2025_01B extends TestOffer_2025_01 {
    constructor() {
        super('B', logMSG, raiseTargetAnalyticsEvent); 
    }
}
 
/*******
Offer execution
*******/
try {
    pollUtil.runPoll(
        () => {
            return isCRRPageReady(); 
        },
        () => {
            jQuery('.tao-cmp-gallery').css('opacity',0); 

            logMSG('Poll success'); 
            
            jQuery('.tao-gallery').css('opacity',0);
            
            let testOffer = new TestOffer_2025_01B();
            testOffer.executeTest(); 
            
        },
        200,
        0,
        () => {
            logMSG('Poll failed');
            raiseTargetAnalyticsEvent('Failed - Poll Failed', true);
            setTimeout(() => {
                 jQuery('.tao-gallery').css('opacity',1); 
                 jQuery('#applicationWrapper').removeClass('addOpacity');
                 jQuery('#applicationWrapper').css('opacity', '1'); 
            }, 3000);
        }
    ); 
} catch (e) {
    logMSG('Exception on Test 2025-26 Exp B: ' + e); 
    raiseTargetAnalyticsEvent('Failed - Error ' + e, true); 
}
 