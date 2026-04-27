<template>
  <div class="contract_page">
    <navigation-bar pageName="自动盖章签署授权委托书" is-back></navigation-bar>

    <div class="contract_content">
      <h1 class="h1">自动盖章签署授权委托书</h1>
      <p>委托方（个人/组织）：</p>
      <p>身份证号码/统一社会信用代码：</p>
      <p>法定代表人：</p>
      <p>联系地址：</p>
      <p>联系电话：</p>
      <br />
      <br />

      <p>受托方：</p>
      <p>统一社会信用代码：</p>
      <p>法定代表人：</p>
      <p>联系地址：</p>
      <p>鉴于委托方与受托方因<span
          class="line"></span>业务达成合意，为使业务顺利开展，委托方、受托方根据《中华人民共和国民法典》、《中华人民共和国电子签名法》等法律法规，经友好协商，就委托方和受托方在<span
          class="line"></span>业务下相关协议的签署以及数字证书的调用达成如下约定，以兹共同遵守。</p>
      <p>一、授权范围</p>
      <p>1、委托方授权受托方将其身份信息资料提交给第三方电子签名机构以及第三方CA认证机构，由受托人协助委托人申请由ＣＡ认证机构生成且由第三方电子签名机构代发的数字证书。</p>
      <p>2、委托方授权受托方自动调用委托方的数字证书，该授权仅限于委托方与受托方就本委托书所载合作业务场景下《中大公证处服务协议》的签署。</p>
      <p>二、授权期限</p>
      <p>本授权委托的有效期为<span class="line"></span>年<span class="line"></span>月<span class="line"></span>日起至<span
          class="line"></span>年<span class="line"></span>月<span class="line"></span>日止，本授权禁止转委托。</p>
      <p>三、其他约定事项</p>
      <p>1、在委托方授权范围内，受托方调用委托方数字证书的行为视为委托方本
        人的操作，委托方对于受托方调用数字证书签订的授权范围内的电子合同产生的一切法律后果承担责任，超越授权范围外受托方调用委托方数字证书签署的文件所产生的法律后果由受托方承担。</p>
      <p>2、本授权委托书自双方盖章后生效，本协议壹式肆份，双方各执贰份，具
        有同等法律效力。</p>
      <p>（以下无正文）</p>
      <p>委托人（盖章）： </p>
      <p><span class="line"></span>年<span class="line"></span>月<span class="line"></span>日</p>
      <br />
      <br />
      <p>受托人（盖章）：</p>
      <p><span class="line"></span>年<span class="line"></span>月<span class="line"></span>日</p>
    </div>
  </div>
</template>
<script setup>
</script>
<style lang="scss" scoped>
.contract_page {
  width: 100%;
  height: 100vh;
  // padding: 10px;
  box-sizing: border-box;
  background: #fff;
  display: flex;
  flex-direction: column;

  .contract_content {
    flex: 1;
    overflow-y: auto;
    padding: 10px;
    box-sizing: border-box;
  }

  // overflow-y: auto;
  .h1 {
    font-size: 20px;
    text-align: center;
  }

  .h2 {
    font-size: 12px;
    font-weight: normal;
    text-align: center;
    margin: 10px 0;
  }

  .h3 {
    font-size: 16px;
    margin-top: 30px;
  }

  p {
    font-size: 14px;
    line-height: 1.8;
    color: #333;
    margin: 10px 0;
  }

  .cblod {
    font-weight: bold;
  }

  .line {
    padding: 0 20px;
    border-bottom: 1px solid #333;
  }
}
</style>