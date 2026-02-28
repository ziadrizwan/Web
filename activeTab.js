let activeTab = document.getElementById("homePage");
if (activeTab.id == "homePage")
{
   alert(activeTab.className);
   activeTab = document.getElementById("home");
}
alert(activeTab.className);


