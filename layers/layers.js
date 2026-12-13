var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_Jobsite_RML_1 = new ol.format.GeoJSON();
var features_Jobsite_RML_1 = format_Jobsite_RML_1.readFeatures(json_Jobsite_RML_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jobsite_RML_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jobsite_RML_1.addFeatures(features_Jobsite_RML_1);
var lyr_Jobsite_RML_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jobsite_RML_1, 
                style: style_Jobsite_RML_1,
                popuplayertitle: 'Jobsite_RML',
                interactive: true,
                title: '<img src="styles/legend/Jobsite_RML_1.png" /> Jobsite_RML'
            });

lyr_GoogleMaps_0.setVisible(true);lyr_Jobsite_RML_1.setVisible(true);
var layersList = [lyr_GoogleMaps_0,lyr_Jobsite_RML_1];
lyr_Jobsite_RML_1.set('fieldAliases', {'id': 'id', 'Jobsite': 'Jobsite', 'FOTO': 'FOTO', });
lyr_Jobsite_RML_1.set('fieldImages', {'id': 'TextEdit', 'Jobsite': 'TextEdit', 'FOTO': 'ExternalResource', });
lyr_Jobsite_RML_1.set('fieldLabels', {'id': 'inline label - always visible', 'Jobsite': 'inline label - always visible', 'FOTO': 'inline label - always visible', });
lyr_Jobsite_RML_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});