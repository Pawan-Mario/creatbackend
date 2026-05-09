import type { Schema, Struct } from '@strapi/strapi';

export interface GalleryGridItem extends Struct.ComponentSchema {
  collectionName: 'components_gallery_grid_items';
  info: {
    displayName: 'grid-item';
  };
  attributes: {
    caption: Schema.Attribute.String;
    col_span: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 3;
          min: 1;
        },
        number
      >;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    postion: Schema.Attribute.Integer;
    row_span: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 3;
          min: 1;
        },
        number
      >;
  };
}

export interface LayoutCategoryLayout extends Struct.ComponentSchema {
  collectionName: 'components_layout_category_layouts';
  info: {
    displayName: 'category-layout';
  };
  attributes: {
    category_name: Schema.Attribute.String;
    col_span: Schema.Attribute.Integer;
    enable_span: Schema.Attribute.Boolean;
    postion_no: Schema.Attribute.Integer;
    row_span: Schema.Attribute.Integer;
  };
}

export interface LayoutSDpoints extends Struct.ComponentSchema {
  collectionName: 'components_layout_s_dpoints';
  info: {
    displayName: 'SDpoints';
  };
  attributes: {
    points: Schema.Attribute.Text;
  };
}

export interface LayoutSdKeypoints extends Struct.ComponentSchema {
  collectionName: 'components_layout_sd_keypoints';
  info: {
    displayName: 'SD_Keypoints';
  };
  attributes: {
    keypoint: Schema.Attribute.Text;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'gallery.grid-item': GalleryGridItem;
      'layout.category-layout': LayoutCategoryLayout;
      'layout.s-dpoints': LayoutSDpoints;
      'layout.sd-keypoints': LayoutSdKeypoints;
    }
  }
}
