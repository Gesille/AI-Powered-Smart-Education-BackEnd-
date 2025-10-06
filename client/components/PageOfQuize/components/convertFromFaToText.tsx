import {
    faCode,
    faFlask,
    faBook,
    faGlobe,
    faLaptopCode,
    faPalette,
    faComments,
    faPhoneAlt,
    faEnvelope,
    faShareAlt,
    faSearch,
    faSlidersH,
    faFilter,
    faSort,
    faChartPie,
    faTable,
    faDatabase,
    faFileAlt,
    faCamera,
    faCalculator,
  } from '@fortawesome/free-solid-svg-icons';
  
  type IconType =
    | typeof faCode
    | typeof faFlask
    | typeof faBook
    | typeof faGlobe
    | typeof faLaptopCode
    | typeof faPalette
    | typeof faComments
    | typeof faPhoneAlt
    | typeof faEnvelope
    | typeof faShareAlt
    | typeof faSearch
    | typeof faSlidersH
    | typeof faFilter
    | typeof faSort
    | typeof faChartPie
    | typeof faTable
    | typeof faDatabase
    | typeof faFileAlt
    | typeof faCamera
    | typeof faCalculator;
  
  function convertFromFaToText(icon: IconType): string {
    switch (icon) {
      case faCode:
        return 'question';
      case faFlask:
        return 'flask';
      case faBook:
        return 'book';
      case faGlobe:
        return 'globe';
      case faLaptopCode:
        return 'laptop-code';
      case faPalette:
        return 'palette';
      case faComments:
        return 'comments';
      case faPhoneAlt:
        return 'phone-flip';
      case faEnvelope:
        return 'envelope';
      case faShareAlt:
        return 'share-nodes';
      case faSearch:
        return 'magnifying-glass';
      case faSlidersH:
        return 'sliders';
      case faFilter:
        return 'filter';
      case faSort:
        return 'sort';
      case faChartPie:
        return 'chart-pie';
      case faTable:
        return 'table';
      case faDatabase:
        return 'database';
      case faFileAlt:
        return 'file-lines';
      case faCamera:
        return 'camera';
      case faCalculator:
        return 'calculator';
      default:
        return 'faQuestion';
    }
  }
  
  export default convertFromFaToText;
  