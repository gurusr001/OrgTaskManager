import React, {useEffect} from 'react'
import { AppFooter, AppHeader } from 'src/components/index'
import {
  CCol,
  CContainer,
  CRow,
  CCard,
} from '@coreui/react'
import { apiUtilities } from 'src/framework/apiendpoint'
import StatsWidgetProgress from "src/components/StatsWidgetProgress"
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";


const HomePage = () => {
  const [kpiData, setkpiData] = React.useState(null);
  const [sliderArr,setSliderArr] = React.useState(null);
  
   var settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 2.5,
            slidesToScroll: 1,
           
          }
        },
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 1.5,
            slidesToScroll: 1,
           
          }
        },
        {
          breakpoint: 600,
          settings: {
            slidesToShow: 1.5,
            slidesToScroll: 1
          }
        },
        {
          breakpoint: 480,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1
          }
        }
      ]
  };
  useEffect(()=>{
    const getKPIData =  async ()=>{

      await apiUtilities.getLandingKPI().then((data)=>{
            //console.log(data)
            if(data.length > 0){
              setkpiData(data)
            }
        }, error=>{
            console.log(error);
        })
    }
    getKPIData();
    getList();
    
  }, [])
  
  const getList =  async ()=>{
    await apiUtilities.getLandingChart().then((data)=>{
     // console.log(data);
      if(data.length > 0){
        setSliderArr(data)
      }else{
        setSliderArr([])
      }
    }, error=>{
        console.log(error);
    })
  }

  return (
    <div>
        <div className="wrapper d-flex flex-column min-vh-100 bg-light">
        <AppHeader />
        <div className="body bg-light flex-grow-1 px-3" style={{marginTop:"-1.5rem"}}>
          <CContainer className='px-0 py-4' fluid>
            <CRow className="justify-content-center">
              {kpiData !== null && kpiData.map((kpiitem, index) =>(
                <CCol sm={12} md={6} lg={3} key={index}>
                  <StatsWidgetProgress content={kpiitem} varient={"statsonly"} />
                </CCol>
              ))}
            </CRow>
            <CRow>
              <div >
                <Slider {...settings} className="activity-hp-charts" >
                    {sliderArr && sliderArr.map((items,key)=>{
                      return( 
                        <CCard key={key} className="p-2 my-4 chartWrap">
                            {items.title && <h3 className='text-center' style={{fontSize:20,fontWeight:700,color:'#333333'}}>{items.title}</h3>}
                            <iframe title={items.title} aria-label="Map" id="datawrapper-chart-GLkG7" src={items.src} scrolling="no" frameBorder="0"
                              style={{
                                width: items.width, // Set the width based on the condition
                                height: items.height, // Set the desired height in pixels
                                border: 'none',
                                margin: 'auto', // Horizontally center the iframe within the container
                                display: 'block', // Center horizontally
                              }}
                                data-external="1"
                              ></iframe>

                        </CCard>
                      )
                    })}
                    
                </Slider>
              </div>
            </CRow>
          </CContainer>
        </div>
        <AppFooter />
        </div>
    </div>
  )
}

export default HomePage
