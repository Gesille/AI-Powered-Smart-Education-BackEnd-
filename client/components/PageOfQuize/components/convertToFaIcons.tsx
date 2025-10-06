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
    faQuestion,
    IconDefinition,
  } from '@fortawesome/free-solid-svg-icons';
  
  /**
   * Converts a text representation of a FontAwesome icon to its corresponding IconDefinition.
   * @param textIcon - The text representation of the icon (e.g., "faCode").
   * @returns The corresponding IconDefinition, or a default icon if no match is found.
   */
  function convertToFaIcons(textIcon: string): IconDefinition {
    switch (textIcon) {
      case 'question':
        return faCode;
      case 'flask':
        return faFlask;
      case 'book':
        return faBook;
      case 'globe':
        return faGlobe;
      case 'laptop-code':
        return faLaptopCode;
      case 'palette':
        return faPalette;
      case 'comments':
        return faComments;
      case 'phone-flip':
        return faPhoneAlt;
      case 'envelope':
        return faEnvelope;
      case 'share-nodes':
        return faShareAlt;
      case 'magnifying-glass':
        return faSearch;
      case 'sliders':
        return faSlidersH;
      case 'filter':
        return faFilter;
      case 'sort':
        return faSort;
      case 'chart-pie':
        return faChartPie;
      case 'table':
        return faTable;
      case 'database':
        return faDatabase;
      case 'file-lines':
        return faFileAlt;
      case 'camera':
        return faCamera;
      case 'calculator':
        return faCalculator;
     
      default:
        return faQuestion;
    }
  }
  
  export default convertToFaIcons;
  