var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_AEP_1 = new ol.format.GeoJSON();
var features_AEP_1 = format_AEP_1.readFeatures(json_AEP_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AEP_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AEP_1.addFeatures(features_AEP_1);
var lyr_AEP_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AEP_1, 
                style: style_AEP_1,
                popuplayertitle: 'AEP',
                interactive: true,
    title: 'AEP<br />\
    <img src="styles/legend/AEP_1_0.png" /> 0 - 20<br />\
    <img src="styles/legend/AEP_1_1.png" /> 20 - 40<br />\
    <img src="styles/legend/AEP_1_2.png" /> 40 - 60<br />\
    <img src="styles/legend/AEP_1_3.png" /> 60 - 80<br />\
    <img src="styles/legend/AEP_1_4.png" /> 80 - 100<br />' });
var format_Commune_2 = new ol.format.GeoJSON();
var features_Commune_2 = format_Commune_2.readFeatures(json_Commune_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Commune_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Commune_2.addFeatures(features_Commune_2);
var lyr_Commune_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Commune_2, 
                style: style_Commune_2,
                popuplayertitle: 'Commune',
                interactive: true,
                title: '<img src="styles/legend/Commune_2.png" /> Commune'
            });
var format_Commune_3 = new ol.format.GeoJSON();
var features_Commune_3 = format_Commune_3.readFeatures(json_Commune_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Commune_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Commune_3.addFeatures(features_Commune_3);
var lyr_Commune_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Commune_3, 
                style: style_Commune_3,
                popuplayertitle: 'Commune',
                interactive: true,
                title: '<img src="styles/legend/Commune_3.png" /> Commune'
            });
var format_Province_4 = new ol.format.GeoJSON();
var features_Province_4 = format_Province_4.readFeatures(json_Province_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Province_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Province_4.addFeatures(features_Province_4);
var lyr_Province_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Province_4, 
                style: style_Province_4,
                popuplayertitle: 'Province',
                interactive: true,
                title: '<img src="styles/legend/Province_4.png" /> Province'
            });
var format_Region_5 = new ol.format.GeoJSON();
var features_Region_5 = format_Region_5.readFeatures(json_Region_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Region_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Region_5.addFeatures(features_Region_5);
var lyr_Region_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Region_5, 
                style: style_Region_5,
                popuplayertitle: 'Region',
                interactive: true,
                title: '<img src="styles/legend/Region_5.png" /> Region'
            });
var format_Route_6 = new ol.format.GeoJSON();
var features_Route_6 = format_Route_6.readFeatures(json_Route_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Route_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Route_6.addFeatures(features_Route_6);
var lyr_Route_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Route_6, 
                style: style_Route_6,
                popuplayertitle: 'Route',
                interactive: true,
                title: '<img src="styles/legend/Route_6.png" /> Route'
            });
var format_Localite_7 = new ol.format.GeoJSON();
var features_Localite_7 = format_Localite_7.readFeatures(json_Localite_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Localite_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Localite_7.addFeatures(features_Localite_7);
var lyr_Localite_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Localite_7, 
                style: style_Localite_7,
                popuplayertitle: 'Localite',
                interactive: true,
                title: '<img src="styles/legend/Localite_7.png" /> Localite'
            });
var format_TauX_BF_8 = new ol.format.GeoJSON();
var features_TauX_BF_8 = format_TauX_BF_8.readFeatures(json_TauX_BF_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TauX_BF_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TauX_BF_8.addFeatures(features_TauX_BF_8);
var lyr_TauX_BF_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TauX_BF_8, 
                style: style_TauX_BF_8,
                popuplayertitle: 'TauX_BF',
                interactive: true,
    title: 'TauX_BF<br />\
    <img src="styles/legend/TauX_BF_8_0.png" /> 0 - 0.2<br />\
    <img src="styles/legend/TauX_BF_8_1.png" /> 0.2 - 0.4<br />\
    <img src="styles/legend/TauX_BF_8_2.png" /> 0.4 - 0.6<br />\
    <img src="styles/legend/TauX_BF_8_3.png" /> 0.6 - 0.8<br />\
    <img src="styles/legend/TauX_BF_8_4.png" /> 0.8 - 1<br />' });
var format_Taux_BI_9 = new ol.format.GeoJSON();
var features_Taux_BI_9 = format_Taux_BI_9.readFeatures(json_Taux_BI_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Taux_BI_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Taux_BI_9.addFeatures(features_Taux_BI_9);
var lyr_Taux_BI_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Taux_BI_9, 
                style: style_Taux_BI_9,
                popuplayertitle: 'Taux_BI',
                interactive: true,
    title: 'Taux_BI<br />\
    <img src="styles/legend/Taux_BI_9_0.png" /> 0 - 0.2<br />\
    <img src="styles/legend/Taux_BI_9_1.png" /> 0.2 - 0.4<br />\
    <img src="styles/legend/Taux_BI_9_2.png" /> 0.4 - 0.6<br />\
    <img src="styles/legend/Taux_BI_9_3.png" /> 0.6 - 0.8<br />\
    <img src="styles/legend/Taux_BI_9_4.png" /> 0.8 - 1<br />' });
var format_Taux_Electricit_10 = new ol.format.GeoJSON();
var features_Taux_Electricit_10 = format_Taux_Electricit_10.readFeatures(json_Taux_Electricit_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Taux_Electricit_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Taux_Electricit_10.addFeatures(features_Taux_Electricit_10);
var lyr_Taux_Electricit_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Taux_Electricit_10, 
                style: style_Taux_Electricit_10,
                popuplayertitle: 'Taux_Electricité',
                interactive: true,
    title: 'Taux_Electricité<br />\
    <img src="styles/legend/Taux_Electricit_10_0.png" /> 3 - 50<br />\
    <img src="styles/legend/Taux_Electricit_10_1.png" /> 50 - 76<br />\
    <img src="styles/legend/Taux_Electricit_10_2.png" /> 76 - 86<br />\
    <img src="styles/legend/Taux_Electricit_10_3.png" /> 86 - 96<br />\
    <img src="styles/legend/Taux_Electricit_10_4.png" /> 96 - 100<br />' });
var format_Mask_11 = new ol.format.GeoJSON();
var features_Mask_11 = format_Mask_11.readFeatures(json_Mask_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Mask_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Mask_11.addFeatures(features_Mask_11);
var lyr_Mask_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Mask_11, 
                style: style_Mask_11,
                popuplayertitle: 'Mask',
                interactive: true,
                title: 'Mask'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_AEP_1.setVisible(true);lyr_Commune_2.setVisible(true);lyr_Commune_3.setVisible(true);lyr_Province_4.setVisible(true);lyr_Region_5.setVisible(true);lyr_Route_6.setVisible(true);lyr_Localite_7.setVisible(true);lyr_TauX_BF_8.setVisible(true);lyr_Taux_BI_9.setVisible(true);lyr_Taux_Electricit_10.setVisible(true);lyr_Mask_11.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_AEP_1,lyr_Commune_2,lyr_Commune_3,lyr_Province_4,lyr_Region_5,lyr_Route_6,lyr_Localite_7,lyr_TauX_BF_8,lyr_Taux_BI_9,lyr_Taux_Electricit_10,lyr_Mask_11];
lyr_AEP_1.set('fieldAliases', {'fid': 'fid', 'code_regio': 'code_regio', 'region_fr': 'region_fr', 'code_provi': 'code_provi', 'province_f': 'province_f', 'code_cercl': 'code_cercl', 'cercle_fr': 'cercle_fr', 'code_commu': 'code_commu', 'commune_fr': 'commune_fr', 'milieu': 'milieu', 'Menages': 'Menages', 'Population': 'Population', 'P_Menages': 'P_Menages', 'P_AEP': 'P_AEP', 'P_Électri': 'P_Électri', 'P_Voirie': 'P_Voirie', 'P_Santé': 'P_Santé', 'P_Éducati': 'P_Éducati', });
lyr_Commune_2.set('fieldAliases', {'fid': 'fid', 'code_regio': 'code_regio', 'region_fr': 'region_fr', 'code_provi': 'code_provi', 'province_f': 'province_f', 'code_cercl': 'code_cercl', 'cercle_fr': 'cercle_fr', 'code_commu': 'code_commu', 'commune_fr': 'commune_fr', 'milieu': 'milieu', 'Menages': 'Menages', 'Population': 'Population', });
lyr_Commune_3.set('fieldAliases', {'fid': 'fid', 'code_regio': 'code_regio', 'region_fr': 'region_fr', 'code_provi': 'code_provi', 'province_f': 'province_f', 'code_cercl': 'code_cercl', 'cercle_fr': 'cercle_fr', 'code_commu': 'code_commu', 'commune_fr': 'commune_fr', 'milieu': 'milieu', 'Menages': 'Menages', 'Population': 'Population', });
lyr_Province_4.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'code_regio': 'code_regio', 'region_fr': 'region_fr', 'code_provi': 'code_provi', 'province_f': 'province_f', 'Menages': 'Menages', 'Population': 'Population', });
lyr_Region_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'code_regio': 'code_regio', 'region_fr': 'region_fr', });
lyr_Route_6.set('fieldAliases', {'gid': 'gid', 'code_regio': 'code_regio', 'region': 'region', 'code_provi': 'code_provi', 'province': 'province', 'code_commu': 'code_commu', 'commune': 'commune', 'type_route': 'type_route', 'nom_fr': 'nom_fr', 'nom_ar': 'nom_ar', 'niveau': 'niveau', 'etat': 'etat', 'milieu': 'milieu', });
lyr_Localite_7.set('fieldAliases', {'id': 'id', 'Annee actu': 'Annee actu', 'Code regio': 'Code regio', 'Region': 'Region', 'Code provi': 'Code provi', 'Prefecture': 'Prefecture', 'Code Cercl': 'Code Cercl', 'Cercle': 'Cercle', 'Code Caida': 'Code Caida', 'Caidat': 'Caidat', 'Code Commu': 'Code Commu', 'Commune': 'Commune', 'Milieu': 'Milieu', 'code douar': 'code douar', 'douar mere': 'douar mere', 'distance d': 'distance d', 'Code local': 'Code local', 'Nom locali': 'Nom locali', 'Nom loca_1': 'Nom loca_1', 'Type local': 'Type local', 'Milieu loc': 'Milieu loc', 'Nb populat': 'Nb populat', 'Nb menages': 'Nb menages', });
lyr_TauX_BF_8.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'code_regio': 'code_regio', 'Région': 'Région', 'code_provi': 'code_provi', 'Province': 'Province', 'code_cercl': 'code_cercl', 'cercle_fr': 'cercle_fr', 'code_commu': 'code_commu', 'Commune': 'Commune', 'Code Douar': 'Code Douar', 'Douar FR': 'Douar FR', 'Douar Ar': 'Douar Ar', 'type_local': 'type_local', 'nb_menages': 'nb_menages', 'nb_menage': 'nb_menage', 'Adduction_': 'Adduction_', 'Eau_Potabl': 'Eau_Potabl', 'Autre sour': 'Autre sour', 'Camion cit': 'Camion cit', 'BI-_Nombre': 'BI-_Nombre', 'BI-_Dispon': 'BI-_Dispon', 'BF-_Nombre': 'BF-_Nombre', 'BF- Nombre': 'BF- Nombre', 'BF Nombre': 'BF Nombre', 'BF-_Dispon': 'BF-_Dispon', 'taux_bi': 'taux_bi', 'taux_bf': 'taux_bf', 'dispo_bi': 'dispo_bi', 'dispo_bf': 'dispo_bf', 'distance_s': 'distance_s', 'rural_type': 'rural_type', 'Longitude': 'Longitude', 'Latitude': 'Latitude', 'MEN': 'MEN', });
lyr_Taux_BI_9.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'code_regio': 'code_regio', 'Région': 'Région', 'code_provi': 'code_provi', 'Province': 'Province', 'code_cercl': 'code_cercl', 'cercle_fr': 'cercle_fr', 'code_commu': 'code_commu', 'Commune': 'Commune', 'Code Douar': 'Code Douar', 'Douar FR': 'Douar FR', 'Douar Ar': 'Douar Ar', 'type_local': 'type_local', 'nb_menages': 'nb_menages', 'nb_menage': 'nb_menage', 'Adduction_': 'Adduction_', 'Eau_Potabl': 'Eau_Potabl', 'Autre sour': 'Autre sour', 'Camion cit': 'Camion cit', 'BI-_Nombre': 'BI-_Nombre', 'BI-_Dispon': 'BI-_Dispon', 'BF-_Nombre': 'BF-_Nombre', 'BF- Nombre': 'BF- Nombre', 'BF Nombre': 'BF Nombre', 'BF-_Dispon': 'BF-_Dispon', 'taux_bi': 'taux_bi', 'taux_bf': 'taux_bf', 'dispo_bi': 'dispo_bi', 'dispo_bf': 'dispo_bf', 'distance_s': 'distance_s', 'rural_type': 'rural_type', 'Longitude': 'Longitude', 'Latitude': 'Latitude', 'MEN': 'MEN', });
lyr_Taux_Electricit_10.set('fieldAliases', {'id': 'id', 'Annee actu': 'Annee actu', 'Code regio': 'Code regio', 'Region': 'Region', 'Code provi': 'Code provi', 'Prefecture': 'Prefecture', 'Code Cercl': 'Code Cercl', 'Cercle': 'Cercle', 'Code Caida': 'Code Caida', 'Caidat': 'Caidat', 'Code Commu': 'Code Commu', 'Commune': 'Commune', 'Code local': 'Code local', 'Nom locali': 'Nom locali', 'Type local': 'Type local', 'Nb menages': 'Nb menages', 'Nb menag_1': 'Nb menag_1', 'Localite b': 'Localite b', 'Type resea': 'Type resea', 'Nb de mena': 'Nb de mena', 'Nb menag_2': 'Nb menag_2', 'Nb menag_3': 'Nb menag_3', 'Nb menag_4': 'Nb menag_4', 'Nb menag_5': 'Nb menag_5', 'Raison non': 'Raison non', 'Qualite ec': 'Qualite ec', 'Coupure el': 'Coupure el', 'Duree moye': 'Duree moye', 'Frequence': 'Frequence', 'Motifs cou': 'Motifs cou', 'Localite_1': 'Localite_1', 'Gere par q': 'Gere par q', 'Nb menag_6': 'Nb menag_6', 'Frequenc_1': 'Frequenc_1', 'longitude': 'longitude', 'latitude': 'latitude', 'Taux': 'Taux', 'Taux1': 'Taux1', });
lyr_Mask_11.set('fieldAliases', {'params': 'params', });
lyr_AEP_1.set('fieldImages', {'fid': 'TextEdit', 'code_regio': 'TextEdit', 'region_fr': 'TextEdit', 'code_provi': 'TextEdit', 'province_f': 'TextEdit', 'code_cercl': 'TextEdit', 'cercle_fr': 'TextEdit', 'code_commu': 'TextEdit', 'commune_fr': 'TextEdit', 'milieu': 'TextEdit', 'Menages': 'TextEdit', 'Population': 'TextEdit', 'P_Menages': 'TextEdit', 'P_AEP': 'TextEdit', 'P_Électri': 'TextEdit', 'P_Voirie': 'TextEdit', 'P_Santé': 'TextEdit', 'P_Éducati': 'TextEdit', });
lyr_Commune_2.set('fieldImages', {'fid': 'TextEdit', 'code_regio': 'TextEdit', 'region_fr': 'TextEdit', 'code_provi': 'TextEdit', 'province_f': 'TextEdit', 'code_cercl': 'TextEdit', 'cercle_fr': 'TextEdit', 'code_commu': 'TextEdit', 'commune_fr': 'TextEdit', 'milieu': 'TextEdit', 'Menages': 'TextEdit', 'Population': 'TextEdit', });
lyr_Commune_3.set('fieldImages', {'fid': 'TextEdit', 'code_regio': 'TextEdit', 'region_fr': 'TextEdit', 'code_provi': 'TextEdit', 'province_f': 'TextEdit', 'code_cercl': 'TextEdit', 'cercle_fr': 'TextEdit', 'code_commu': 'TextEdit', 'commune_fr': 'TextEdit', 'milieu': 'TextEdit', 'Menages': 'TextEdit', 'Population': 'TextEdit', });
lyr_Province_4.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'code_regio': 'TextEdit', 'region_fr': 'TextEdit', 'code_provi': 'TextEdit', 'province_f': 'TextEdit', 'Menages': 'TextEdit', 'Population': 'TextEdit', });
lyr_Region_5.set('fieldImages', {'OBJECTID': 'TextEdit', 'code_regio': 'TextEdit', 'region_fr': 'TextEdit', });
lyr_Route_6.set('fieldImages', {'gid': 'TextEdit', 'code_regio': 'TextEdit', 'region': 'TextEdit', 'code_provi': 'TextEdit', 'province': 'TextEdit', 'code_commu': 'TextEdit', 'commune': 'TextEdit', 'type_route': 'TextEdit', 'nom_fr': 'TextEdit', 'nom_ar': 'TextEdit', 'niveau': 'TextEdit', 'etat': 'TextEdit', 'milieu': 'TextEdit', });
lyr_Localite_7.set('fieldImages', {'id': 'TextEdit', 'Annee actu': 'TextEdit', 'Code regio': 'TextEdit', 'Region': 'TextEdit', 'Code provi': 'TextEdit', 'Prefecture': 'TextEdit', 'Code Cercl': 'TextEdit', 'Cercle': 'TextEdit', 'Code Caida': 'TextEdit', 'Caidat': 'TextEdit', 'Code Commu': 'TextEdit', 'Commune': 'TextEdit', 'Milieu': 'TextEdit', 'code douar': 'TextEdit', 'douar mere': 'TextEdit', 'distance d': 'TextEdit', 'Code local': 'TextEdit', 'Nom locali': 'TextEdit', 'Nom loca_1': 'TextEdit', 'Type local': 'TextEdit', 'Milieu loc': 'TextEdit', 'Nb populat': 'TextEdit', 'Nb menages': 'TextEdit', });
lyr_TauX_BF_8.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'code_regio': 'TextEdit', 'Région': 'TextEdit', 'code_provi': 'TextEdit', 'Province': 'TextEdit', 'code_cercl': 'TextEdit', 'cercle_fr': 'TextEdit', 'code_commu': 'TextEdit', 'Commune': 'TextEdit', 'Code Douar': 'TextEdit', 'Douar FR': 'TextEdit', 'Douar Ar': 'TextEdit', 'type_local': 'TextEdit', 'nb_menages': 'TextEdit', 'nb_menage': 'TextEdit', 'Adduction_': 'TextEdit', 'Eau_Potabl': 'TextEdit', 'Autre sour': 'TextEdit', 'Camion cit': 'TextEdit', 'BI-_Nombre': 'TextEdit', 'BI-_Dispon': 'TextEdit', 'BF-_Nombre': 'TextEdit', 'BF- Nombre': 'TextEdit', 'BF Nombre': 'TextEdit', 'BF-_Dispon': 'TextEdit', 'taux_bi': 'TextEdit', 'taux_bf': 'TextEdit', 'dispo_bi': 'TextEdit', 'dispo_bf': 'TextEdit', 'distance_s': 'TextEdit', 'rural_type': 'TextEdit', 'Longitude': 'TextEdit', 'Latitude': 'TextEdit', 'MEN': 'TextEdit', });
lyr_Taux_BI_9.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'code_regio': 'TextEdit', 'Région': 'TextEdit', 'code_provi': 'TextEdit', 'Province': 'TextEdit', 'code_cercl': 'TextEdit', 'cercle_fr': 'TextEdit', 'code_commu': 'TextEdit', 'Commune': 'TextEdit', 'Code Douar': 'TextEdit', 'Douar FR': 'TextEdit', 'Douar Ar': 'TextEdit', 'type_local': 'TextEdit', 'nb_menages': 'TextEdit', 'nb_menage': 'TextEdit', 'Adduction_': 'TextEdit', 'Eau_Potabl': 'TextEdit', 'Autre sour': 'TextEdit', 'Camion cit': 'TextEdit', 'BI-_Nombre': 'TextEdit', 'BI-_Dispon': 'TextEdit', 'BF-_Nombre': 'TextEdit', 'BF- Nombre': 'TextEdit', 'BF Nombre': 'TextEdit', 'BF-_Dispon': 'TextEdit', 'taux_bi': 'TextEdit', 'taux_bf': 'TextEdit', 'dispo_bi': 'TextEdit', 'dispo_bf': 'TextEdit', 'distance_s': 'TextEdit', 'rural_type': 'TextEdit', 'Longitude': 'TextEdit', 'Latitude': 'TextEdit', 'MEN': 'TextEdit', });
lyr_Taux_Electricit_10.set('fieldImages', {'id': 'TextEdit', 'Annee actu': 'TextEdit', 'Code regio': 'TextEdit', 'Region': 'TextEdit', 'Code provi': 'TextEdit', 'Prefecture': 'TextEdit', 'Code Cercl': 'TextEdit', 'Cercle': 'TextEdit', 'Code Caida': 'TextEdit', 'Caidat': 'TextEdit', 'Code Commu': 'TextEdit', 'Commune': 'TextEdit', 'Code local': 'TextEdit', 'Nom locali': 'TextEdit', 'Type local': 'TextEdit', 'Nb menages': 'TextEdit', 'Nb menag_1': 'TextEdit', 'Localite b': 'TextEdit', 'Type resea': 'TextEdit', 'Nb de mena': 'TextEdit', 'Nb menag_2': 'TextEdit', 'Nb menag_3': 'TextEdit', 'Nb menag_4': 'TextEdit', 'Nb menag_5': 'TextEdit', 'Raison non': 'TextEdit', 'Qualite ec': 'TextEdit', 'Coupure el': 'TextEdit', 'Duree moye': 'TextEdit', 'Frequence': 'TextEdit', 'Motifs cou': 'TextEdit', 'Localite_1': 'TextEdit', 'Gere par q': 'TextEdit', 'Nb menag_6': 'TextEdit', 'Frequenc_1': 'TextEdit', 'longitude': 'TextEdit', 'latitude': 'TextEdit', 'Taux': 'TextEdit', 'Taux1': 'TextEdit', });
lyr_Mask_11.set('fieldImages', {'params': '', });
lyr_AEP_1.set('fieldLabels', {'fid': 'no label', 'code_regio': 'no label', 'region_fr': 'no label', 'code_provi': 'no label', 'province_f': 'no label', 'code_cercl': 'no label', 'cercle_fr': 'no label', 'code_commu': 'no label', 'commune_fr': 'no label', 'milieu': 'no label', 'Menages': 'no label', 'Population': 'no label', 'P_Menages': 'no label', 'P_AEP': 'no label', 'P_Électri': 'no label', 'P_Voirie': 'no label', 'P_Santé': 'no label', 'P_Éducati': 'no label', });
lyr_Commune_2.set('fieldLabels', {'fid': 'no label', 'code_regio': 'no label', 'region_fr': 'no label', 'code_provi': 'no label', 'province_f': 'no label', 'code_cercl': 'no label', 'cercle_fr': 'no label', 'code_commu': 'no label', 'commune_fr': 'no label', 'milieu': 'no label', 'Menages': 'no label', 'Population': 'no label', });
lyr_Commune_3.set('fieldLabels', {'fid': 'no label', 'code_regio': 'no label', 'region_fr': 'no label', 'code_provi': 'no label', 'province_f': 'no label', 'code_cercl': 'no label', 'cercle_fr': 'no label', 'code_commu': 'no label', 'commune_fr': 'no label', 'milieu': 'no label', 'Menages': 'no label', 'Population': 'no label', });
lyr_Province_4.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'code_regio': 'no label', 'region_fr': 'no label', 'code_provi': 'no label', 'province_f': 'no label', 'Menages': 'no label', 'Population': 'no label', });
lyr_Region_5.set('fieldLabels', {'OBJECTID': 'no label', 'code_regio': 'no label', 'region_fr': 'no label', });
lyr_Route_6.set('fieldLabels', {'gid': 'no label', 'code_regio': 'no label', 'region': 'no label', 'code_provi': 'no label', 'province': 'no label', 'code_commu': 'no label', 'commune': 'no label', 'type_route': 'no label', 'nom_fr': 'no label', 'nom_ar': 'no label', 'niveau': 'no label', 'etat': 'no label', 'milieu': 'no label', });
lyr_Localite_7.set('fieldLabels', {'id': 'no label', 'Annee actu': 'no label', 'Code regio': 'no label', 'Region': 'no label', 'Code provi': 'no label', 'Prefecture': 'no label', 'Code Cercl': 'no label', 'Cercle': 'no label', 'Code Caida': 'no label', 'Caidat': 'no label', 'Code Commu': 'no label', 'Commune': 'no label', 'Milieu': 'no label', 'code douar': 'no label', 'douar mere': 'no label', 'distance d': 'no label', 'Code local': 'no label', 'Nom locali': 'no label', 'Nom loca_1': 'no label', 'Type local': 'no label', 'Milieu loc': 'no label', 'Nb populat': 'no label', 'Nb menages': 'no label', });
lyr_TauX_BF_8.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'code_regio': 'no label', 'Région': 'no label', 'code_provi': 'no label', 'Province': 'no label', 'code_cercl': 'no label', 'cercle_fr': 'no label', 'code_commu': 'no label', 'Commune': 'no label', 'Code Douar': 'no label', 'Douar FR': 'no label', 'Douar Ar': 'no label', 'type_local': 'no label', 'nb_menages': 'no label', 'nb_menage': 'no label', 'Adduction_': 'no label', 'Eau_Potabl': 'no label', 'Autre sour': 'no label', 'Camion cit': 'no label', 'BI-_Nombre': 'no label', 'BI-_Dispon': 'no label', 'BF-_Nombre': 'no label', 'BF- Nombre': 'no label', 'BF Nombre': 'no label', 'BF-_Dispon': 'no label', 'taux_bi': 'no label', 'taux_bf': 'no label', 'dispo_bi': 'no label', 'dispo_bf': 'no label', 'distance_s': 'no label', 'rural_type': 'no label', 'Longitude': 'no label', 'Latitude': 'no label', 'MEN': 'no label', });
lyr_Taux_BI_9.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'code_regio': 'no label', 'Région': 'no label', 'code_provi': 'no label', 'Province': 'no label', 'code_cercl': 'no label', 'cercle_fr': 'no label', 'code_commu': 'no label', 'Commune': 'no label', 'Code Douar': 'no label', 'Douar FR': 'no label', 'Douar Ar': 'no label', 'type_local': 'no label', 'nb_menages': 'no label', 'nb_menage': 'no label', 'Adduction_': 'no label', 'Eau_Potabl': 'no label', 'Autre sour': 'no label', 'Camion cit': 'no label', 'BI-_Nombre': 'no label', 'BI-_Dispon': 'no label', 'BF-_Nombre': 'no label', 'BF- Nombre': 'no label', 'BF Nombre': 'no label', 'BF-_Dispon': 'no label', 'taux_bi': 'no label', 'taux_bf': 'no label', 'dispo_bi': 'no label', 'dispo_bf': 'no label', 'distance_s': 'no label', 'rural_type': 'no label', 'Longitude': 'no label', 'Latitude': 'no label', 'MEN': 'no label', });
lyr_Taux_Electricit_10.set('fieldLabels', {'id': 'no label', 'Annee actu': 'no label', 'Code regio': 'no label', 'Region': 'no label', 'Code provi': 'no label', 'Prefecture': 'no label', 'Code Cercl': 'no label', 'Cercle': 'no label', 'Code Caida': 'no label', 'Caidat': 'no label', 'Code Commu': 'no label', 'Commune': 'no label', 'Code local': 'no label', 'Nom locali': 'no label', 'Type local': 'no label', 'Nb menages': 'no label', 'Nb menag_1': 'no label', 'Localite b': 'no label', 'Type resea': 'no label', 'Nb de mena': 'no label', 'Nb menag_2': 'no label', 'Nb menag_3': 'no label', 'Nb menag_4': 'no label', 'Nb menag_5': 'no label', 'Raison non': 'no label', 'Qualite ec': 'no label', 'Coupure el': 'no label', 'Duree moye': 'no label', 'Frequence': 'no label', 'Motifs cou': 'no label', 'Localite_1': 'no label', 'Gere par q': 'no label', 'Nb menag_6': 'no label', 'Frequenc_1': 'no label', 'longitude': 'no label', 'latitude': 'no label', 'Taux': 'no label', 'Taux1': 'no label', });
lyr_Mask_11.set('fieldLabels', {'params': 'no label', });
lyr_Mask_11.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});