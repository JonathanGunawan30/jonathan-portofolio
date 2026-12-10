(function(h,o,u,n,d) {
  h=h[d]=h[d]||{q:[],onReady:function(c){h.q.push(c)}}
  d=o.createElement(u);d.async=1;d.src=n;d.crossOrigin=''
  n=o.getElementsByTagName(u)[0];n.parentNode.insertBefore(d,n)
})(window,document,'script','https://www.datadoghq-browser-agent.com/us5/v7/datadog-rum.js','DD_RUM')

window.DD_RUM.onReady(function() {
  window.DD_RUM.init({
    applicationId: 'd607ff2c-61d1-412b-b9d4-0213bafbbac2',
    clientToken: 'pubb0284be8ba96e4f000f4c359eb9d0404',
    remoteConfiguration: {
      id: '58ed5f9e-e4c0-40ec-9c14-8f329d1432f3',
    },
    site: 'us5.datadoghq.com',
    service: 'jonathangunawan-web',
    env: 'prod',
    version: '1.0.0',
    sessionSampleRate: 100,
    sessionReplaySampleRate: 20,
    trackResources: true,
    trackUserInteractions: true,
    trackLongTasks: true,
  });
});